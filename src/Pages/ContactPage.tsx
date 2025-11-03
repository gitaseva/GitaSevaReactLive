import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "react-toastify/dist/ReactToastify.css";
import HomeService from "../Services/Home";
import { _get_i18Lang } from "../i18n";
import "../Styles/Home.css";
import Reset from "../Images/resetblack.png";
import { Button, Modal } from "react-bootstrap";
import krishnaImg from "../assets/img/gita-seva-trust.png";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
interface contactProps {
  name: string;
  phoneNumber: any;
  email: any;
  messageContent: string;
  contactType: string;
  userId: string;
  medium: 1;
  deviceDetails: string;
}

export const ContactPage = () => {
  const { t } = useTranslation();
  const currentLanguage = _get_i18Lang();
  const navigate = useNavigate();
  // const names = localStorage?.getItem("")

  const [data, setData] = useState<contactProps>({
    name: localStorage.getItem("UserName") || "",
    phoneNumber: localStorage.getItem("Phone") || "",
    email: localStorage.getItem("Email") || "",
    messageContent: "",
    contactType: "1",
    userId: localStorage.getItem("UserId") || "",
    medium: 1,
    deviceDetails: "",
  });

  const [captchaValue, setCaptchaValue] = useState<any>("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [showModel, setShowModel] = useState<boolean>(false);

  const [error, setError] = React.useState<{
    show: boolean;
    number: string | undefined;
    name: string | undefined;
    email: string | undefined;
    note: string | undefined;
    captchaError: string | undefined;
  }>({
    show: false,
    number: undefined,
    name: undefined,
    email: undefined,
    note: undefined,
    captchaError: undefined,
  });

  const isValidEmail = "[a-z0-9]+@[a-z]+.[a-z]{2,3}";

  const [compareCaptcha, setCompareCaptcha] = useState("");
  const [selectedInput, setSelectedInput] = useState<string | null>(null);

  const characters = "abc123";
  const isLoggedIn = !!localStorage.getItem("UserId") as any

  const handleInputClick = (inputName: string) => {
    if (isLoggedIn) {
      setSelectedInput(inputName);
      setShowModel(true);

      // 👇 blur the focused element immediately to stop blinking cursor
      setTimeout(() => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      }, 0);
    }
  };

  const handleConfirm = () => {
    setShowModel(false);
    if (selectedInput) {
      navigate("/profile", { state: { inputName: selectedInput } });
    }
  };

  const handleCloseModal = () => {
    setShowModel(false);
    // 👇 ensure input loses focus after modal closes
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    handleValidation();

    if (!error.name && !error.note && captchaValue === compareCaptcha) {
      let newEntry = {
        ...data,
        contactType: parseInt(data.contactType),
      };
      if (data.messageContent.length > 0) {
        HomeService.postcontact(newEntry).then((result: any) => {
          if (result.status) {
            setShowSuccess(true);
            setCaptchaValue("");
            setData({
              name: localStorage.getItem("UserName") || "",
              phoneNumber: localStorage.getItem("Phone") || "",
              email: localStorage.getItem("Email") || "",
              messageContent: "",
              contactType: "1",
              userId: "",
              medium: 1,
              deviceDetails: "",
            });
            setError({
              show: false,
              number: undefined,
              name: undefined,
              email: undefined,
              note: undefined,
              captchaError: undefined,
            });
          }
        });
      }
    }
  };

  const generateCaptcha = (length: any) => {
    let result = "";
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
      setCompareCaptcha(result);
    }
  };

  const handleValidation = () => {
    setError((e) => ({
      ...e,
      name: data.name?.trim() === "" ? "Please enter your name" : undefined,
      number:
        data.phoneNumber?.trim() === ""
          ? "Please enter mobile number"
          : undefined,
      email:
        data.email?.trim() === ""
          ? "Please enter email address"
          : error.email === undefined
            ? undefined
            : error.email,
      note:
        data.messageContent?.trim() === ""
          ? "Please enter a message"
          : undefined,
      captchaError:
        captchaValue !== compareCaptcha
          ? "Please enter captcha"
          : undefined,
    }));
  };

  useEffect(() => {
    generateCaptcha(6);
  }, [
    showSuccess,
    localStorage.getItem("SignKey"),
  ]);
  const [windowWidth, setWindowWidth] = useState(0);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
  });  

  return (
    <div className="row">
      <div className="col-12">
        <div style={{ display: "grid" }}>
          <span
            style={{
              color: "#d11501",
              fontSize: "32px",
              margin: "20px 0px 10px",
              fontStyle: "normal",
              fontFamily: "ChanakyaUniBold",
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            {t("contact_tr")}
          </span>
          <div
            style={{
              // border: "1px solid #e8d7d7",
              // padding: "20px",
              borderRadius: "10px",
            }}
          >
            <form>
              <div className="row" style={{ display: "flex" }}>
                <div className="col-lg-6 col-md-12 col-xs-12">
                  <div>
                    <input
                      name="name"
                      id="name"
                      placeholder={t("Name_tr")}
                      autoComplete="off"
                      value={data.name}
                      className="contactContent"
                      // disabled={isLoggedIn}
                      readOnly={isLoggedIn}
                      onClick={() => {
                        handleInputClick("name")
                      }}
                      style={{
                        // marginRight: "22px",
                        marginBottom: "15px",
                        width: "-webkit-fill-available",
                        background: localStorage.getItem("UserName") ? "#e9ecef" : "#fff"
                      }}
                      onChange={(e) => {
                        setError((e) => ({ ...e, name: undefined }));
                        let v = e.currentTarget?.value ?? undefined;
                        setData({
                          ...data,
                          name: v,
                        });
                      }}
                    // onBlur={(e) => {
                    //   let value = e.currentTarget?.value ?? undefined;
                    //   if (value === undefined || value === "") {
                    //     setError((e) => ({
                    //       ...e,
                    //       name: "Please enter a valid name",
                    //     }));
                    //   } else {
                    //     setData({
                    //       ...data,
                    //       name: value?.trim(),
                    //     });
                    //   }
                    // }}
                    />
                    {error.name && (
                      <small
                        style={{
                          color: "red",
                          marginLeft: 5,
                          fontSize: "18px",
                        }}
                      >
                        {error.name}
                      </small>
                    )}
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-xs-12">
                  <div>
                    <input
                      name="phoneNumber"
                      id="phoneNumber"
                      type="number"
                      // ref={phoneRef}
                      maxLength={10}
                      placeholder={t("Mobile_No_tr")}
                      disabled={localStorage?.getItem("fixedUserId") === "phone"}
                      readOnly={isLoggedIn}
                      onClick={() => {
                        handleInputClick("phone")
                      }}
                      value={data.phoneNumber}
                      className="input contactContent"
                      style={{
                        // marginRight: "22px",
                        width: "-webkit-fill-available",
                        background: localStorage?.getItem("Phone") === null || "" ? "#fff" : "#e9ecef"
                      }}
                      onChange={(e) => {
                        setError((e) => ({ ...e, number: undefined }));
                        let v = e.currentTarget?.value ?? undefined;
                        if (data.phoneNumber?.trim().length <= 9) {
                          setData({
                            ...data,
                            phoneNumber: v,
                          });
                        }
                      }}
                    // onBlur={(e) => {
                    //   let value = e.currentTarget?.value ?? undefined;
                    //   if (value !== undefined && value.length !== 10) {
                    //     setError((e) => ({
                    //       ...e,
                    //       number: "Please enter 10 digit mobile number",
                    //     }));
                    //   } else {
                    //     setData({
                    //       ...data,
                    //       phoneNumber: value?.trim(),
                    //     });
                    //   }
                    // }}
                    />
                    {error.number && (
                      <small
                        style={{
                          color: "red",
                          marginLeft: 5,
                          fontSize: "18px",
                        }}
                      >
                        {error.number}
                      </small>
                    )}
                  </div>
                </div>
              </div>
              <div className="row" style={{ marginTop: "15px" }}>
                <div className="col-lg-6 col-md-12 col-xs-12">
                  <div>
                    <input
                      name="email"
                      type="email"
                      disabled={localStorage.getItem("fixedUserId") === "email"}
                      placeholder={t("E_Mail_tr")}
                      readOnly={isLoggedIn}
                      onClick={() => {
                        handleInputClick("email")
                      }}
                      onChange={(e) => {
                        setError((e) => ({ ...e, email: undefined }));
                        let v = e.currentTarget?.value ?? undefined;
                        setData({
                          ...data,
                          email: v,
                        });
                      }}
                      value={data.email || localStorage.getItem("Email")}
                      className="contactContent"
                      style={{
                        // marginRight: "22px",
                        width: "-webkit-fill-available",
                        background:
                          localStorage.getItem("fixedUserId") === "email"
                            ? "#E9ECEF"
                            : "#fff",
                      }}
                    // onBlur={(e) => {
                    //   let value = e.currentTarget?.value ?? undefined;
                    //   if (value !== undefined && !value.match(isValidEmail)) {
                    //     setError((e) => ({
                    //       ...e,
                    //       email: "Please enter a valid email address",
                    //     }));
                    //   } else {
                    //     setData({
                    //       ...data,
                    //       email: value?.trim(),
                    //     });
                    //   }
                    // }}
                    // required
                    />
                    {error.email && (
                      <small
                        style={{
                          color: "red",
                          marginLeft: 5,
                          fontSize: "18px",
                        }}
                      >
                        {error.email}
                      </small>
                    )}
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-xs-12" style={{ marginTop: windowWidth <= 768 ? "13px" : "" }}>
                  <select
                    name="contactType"
                    value={data.contactType}
                    className="contactContent"
                    onChange={(e) => {
                      let v = e.currentTarget?.value ?? undefined;
                      setData({
                        ...data,
                        contactType: v,
                      });
                    }}
                    style={{
                      // marginRight: "22px",
                      width: "-webkit-fill-available",
                    }}
                  >
                    <option value="1">{t("generalQuery_tr")}</option>
                    <option value="2">{t("E_books_tr")}</option>
                    <option value="3"> {t("Audios_tr")}</option>
                    <option value="4">{t("Pravachan_tr")}</option>
                    <option value="5">{t("Article_tr")}</option>
                    <option value="6">{t("Kalyan_tr")}</option>
                    <option value="7">{t("Kalyan_Kalpataru_tr")}</option>
                    <option value="8">{t("MonthlyMagazine_tr")}</option>
                    <option value="9">{t("vivek_vani_tr")}</option>
                    <option value="10">{t("other_tr")}</option>
                  </select>
                </div>
              </div>
              <div className="row" style={{ marginTop: "15px" }}>
                <div className="col-12" style={{ display: "grid" }}>
                  <textarea
                    name="messageContent"
                    placeholder={t("your_suggestions_tr")}
                    onChange={(e) => {
                      setError((e) => ({ ...e, note: undefined }));
                      let v = e.currentTarget?.value ?? undefined;
                      setData({
                        ...data,
                        messageContent: v,
                      });
                    }}
                    value={data.messageContent}
                    className="contactContent"
                    style={{
                      height: "100px",
                      // marginRight: "22px",
                      marginBottom: "15px",
                      width: "-webkit-fill-available",
                    }}
                    onBlur={(e) => {
                      let value = e.currentTarget?.value ?? undefined;
                      if (value === undefined || value === "") {
                        setError((e) => ({
                          ...e,
                          note: "Please enter a valid message",
                        }));
                      } else {
                        setData({
                          ...data,
                          messageContent: value?.trim(),
                        });
                      }
                    }}
                  />
                  {error.note && (
                    <small
                      style={{ color: "red", marginLeft: 5, fontSize: "18px" }}
                    >
                      {error.note}
                    </small>
                  )}
                </div>
                {/* <div className="col-lg-6 col-md-12 col-xs-12">
                  <div style={{ display: "flex" }}>
                    <h4
                      style={{
                        margin: "5px 0 0 5px",
                        width: "12%",
                        fontSize: "25px",
                        textDecoration: "line-through",
                      }}
                    >
                      {compareCaptcha}
                    </h4>
                    <input
                      type="text"
                      id=""
                      className="contactContent"
                      placeholder="Enter Captcha"
                      autoComplete="off"
                      style={{ width: "24%" }}
                      value={captchaValue}
                      onChange={(e) => {
                        setError((e) => ({ ...e, captchaError: undefined }));
                        let v = e.currentTarget?.value ?? undefined;
                        setCaptchaValue(v);
                      }}
                      onBlur={(e) => {
                        let value = e.currentTarget?.value ?? undefined;
                        if (
                          value === undefined ||
                          value.length > 6 ||
                          value.length < 6
                        ) {
                          setError((e) => ({
                            ...e,
                            captchaError: "Please enter a valid captcha",
                          }));
                        }
                      }}
                    />
                    <img
                      alt="reset"
                      src={Reset}
                      className="resetimg"
                      style={{ margin: "7px 0 0 10px" }}
                      onClick={() => {
                        generateCaptcha(6);
                      }}
                    />
                  </div>
                  {error.captchaError && (
                    <small
                      style={{ color: "red", marginLeft: 5, fontSize: "18px" }}
                    >
                      {error.captchaError}
                    </small>
                  )}
                </div> */}

                <div className="col-lg-6 col-md-12 col-xs-12">
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <h4
                      style={{
                        margin: "5px 10px 0 5px", // Added right margin for spacing
                        width: "auto", // Adjusted width to fit content
                        fontSize: "25px",
                        textDecoration: "line-through",
                      }}
                    >
                      {compareCaptcha}
                    </h4>
                    <input
                      type="text"
                      id=""
                      className="contactContent"
                      placeholder="Enter Captcha"
                      autoComplete="off"
                      style={{ width: "100%", marginRight: "10px" }} // Added right margin
                      value={captchaValue}
                      onChange={(e) => {
                        setError((prevError) => ({
                          ...prevError,
                          captchaError: undefined,
                        }));
                        const v = e.currentTarget?.value;
                        setCaptchaValue(v);
                      }}
                      onBlur={(e) => {
                        const value = e.currentTarget?.value;
                        if (value === undefined || value.length !== 6) {
                          setError((prevError) => ({
                            ...prevError,
                            captchaError:
                              "Please enter a valid 6-digit captcha", // More specific message
                          }));
                        }
                      }}
                    />
                    <img
                      alt="reset"
                      src={Reset}
                      className="resetimg"
                      style={{ margin: "7px 0 0 0", cursor: "pointer" }} // Adjusted margin and added cursor
                      onClick={() => {
                        generateCaptcha(6);
                      }}
                    />
                  </div>
                  {error.captchaError && (
                    <small
                      style={{ color: "red", marginLeft: 5, fontSize: "18px" }}
                    >
                      {error.captchaError}
                    </small>
                  )}
                </div>
              </div>
              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <button
                  className="inputbutton"
                  onClick={handleSubmit}
                  formNoValidate
                  style={{ fontSize: "20px" }}
                >
                  {t("send_tr")}
                </button>
              </div>
            </form>
          </div>
        </div>
        <Modal show={showSuccess} style={{ borderRadius: "15px" }}>
          <Modal.Header
            aria-labelledby="mySmallModalLabel"
            aria-hidden="true"
            style={{ border: "none" }}
          >
            <Modal.Title style={{ color: "orange" }}>
              {t("thank_you_tr")}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div>
              <label style={{ fontSize: "18px" }}>
                {currentLanguage === "hindi" ? (
                  <label>
                    हमें आपका संदेश प्राप्त हो गया है। हम आपको जल्द ही दिये गए
                    ई-मेल या मोबाइल नंबर पर संपर्क करेंगे। धैर्य रखने के लिये
                    धन्यवाद।
                  </label>
                ) : (
                  <label>
                    We have received your message. We will contact you soon on
                    the given email or mobile number. Thank you for being
                    patient.
                  </label>
                )}
              </label>
            </div>
          </Modal.Body>
          <Modal.Footer style={{ border: "none" }}>
            <Button
              onClick={() => {
                setShowSuccess(false);
              }}
              variant="secondary"
            >
              {t("close_tr")}
            </Button>
          </Modal.Footer>
        </Modal>
        <Dialog open={showModel}>
          <DialogContent>
            <DialogContentText>
              <div>
                <label
                  style={{
                    fontSize: "16px",
                    textAlign: "center",
                    color: "#000",
                    width: "225px",
                    margin: "0 0 -20px 0",
                    padding: "8px 0",
                    minHeight: "52px",
                    fontFamily: "ChanakyaUni",
                    scrollbarWidth: "none",
                  }}
                >
                  {currentLanguage === "hindi" ? (
                    <label>
                      क्या आप प्रोफ़ाइल अपडेट करना चाहते हैं{" "}
                    </label>
                  ) : (
                    <label>
                      Are You sure to update profile?{" "}
                    </label>
                  )}
                </label>
              </div>
            </DialogContentText>
          </DialogContent>
          <DialogActions
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Button
              onClick={handleConfirm}
              style={{
                backgroundColor: "#f44336",
                color: "#fff",
                padding: "5px 20px",
              }}
              autoFocus
            >
              Yes
            </Button>
            <Button
              onClick={handleCloseModal}
              style={{
                boxShadow:
                  "0 3px 1px -2px rgba(0,0,0,.2), 0 2px 2px 0 rgba(0,0,0,.14), 0 1px 5px 0 rgba(0,0,0,.12)",
                color: "#212121",
                boxSizing: "border-box",
                border: "1px solid #E8E8E8",
                background: "#fff",
                padding: "5px 20px",
              }}
              autoFocus
            >
              No
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
};
