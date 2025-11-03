import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ProfileService from "../Services/Profile";
import i18n, { _get_i18Lang } from "../i18n";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import EditIcon from "../assets/img/mark-grey.png";
import BackArrow from "../assets/img/leftArrow1.png";
import "../Styles/Profile.css";
import ProfileSidePanel from "./ProfileSidePanel";
import { storage } from "./Firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import UserWhite from "../Images/profile-image.png";
import Loader from "./Loader";
import { useUser } from "../Contexts/UserContext";
import ProfileIcon from "../assets/img/profile-icon1.png";
import { log } from "console";

type LocationState = {
  inputName?: "name" | "email" | "phone";
};
export interface IUserModel {
  userId?: string;
  name: string;
  email: string;
  baseFile: any;
  address1: string;
  address2: string;
  city: string;
  state: string;
  country: string;
  countrytype: string;
  pinCode: string;
  language: string;
  phoneNumber: string;
  displaycity: string;
  displaycountry: string;
  displaystate: string;
}

const Profile = () => {
  const { t } = useTranslation();

  const { userImg, setUserImg } = useUser();

  const [hide, setHide] = useState(false);
  const [states, setStates] = useState<any[]>([]);
  const [district, setDistrict] = useState<any[]>([]);
  const [countrys, setCountrys] = useState<any[]>([]);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [image, setImage] = useState<any>(null);
  const [url, setUrl] = useState<any>(null);

  const [baseFile, setBaseFile] = useState<any>('');
  const [loading, setLoading] = useState(false);

  const [profileMessage, setProfileMessage] = useState<string | undefined>("")

  const [data, setData] = useState<IUserModel>({
    name: localStorage.getItem('UserName') || "",
    email: localStorage.getItem('Email') || "",
    baseFile: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    country: "",
    countrytype: "",
    pinCode: "",
    language: "",
    phoneNumber: localStorage.getItem('Phone') || "",
    displaycity: "",
    displaycountry: "",
    displaystate: "",
  });

  const UserIdentity = localStorage.getItem("UserId") as string;
  const colors = "#FF9800";

  const [errorMsg, showErrorMsg] = useState("")
  const [fileName, setFileName] = useState<string>("") // ⬅️ NEW

  const handleImageChange = (e: any) => {
    const filesSelected = e.target.files;
    if (!filesSelected) return;
    const allowedTypes = ["image/bmp", "image/jpeg", "image/png"];
    if (!allowedTypes.includes(filesSelected[0].type)) {
      showErrorMsg("Only BMP, JPG, and PNG formats are allowed.");
      // alert("Only BMP, JPG, and PNG formats are allowed.");
      setTimeout(() => {
        showErrorMsg("");
      }, 3000);
      return;
    }

    if (filesSelected.length > 0) {
      const fileToLoad = filesSelected[0];
      setFileName(fileToLoad.name); // ⬅️ NEW

      const fileReader = new FileReader();
      fileReader.onload = function (fileLoadedEvent) {
        const srcData = fileLoadedEvent?.target?.result;
        setBaseFile(srcData?.toString());
      };

      fileReader.readAsDataURL(fileToLoad);
    }

  };

  const getDistrict = async (id: string) => {
    if (id) {
      const res = await ProfileService.getDistrict(id, _get_i18Lang());
      if (res?.status) {
        setDistrict(res?.result);
        setData({ ...data, city: res?.result?.name });
      } else {
        console.error("Error fetching data:", res?.message);
      }
    }
  };

  const handleBlur = () => {
    setProfileMessage("");
  };

  const handleUpdate = () => {
    if (data.phoneNumber.length !== 10 && data.phoneNumber.length > 0) {
      setProfileMessage("Enter 10 digits / 10 अंक दर्ज करें");
      return; // stop execution
    }

    setLoading(true);
    const updateData = async () => {
      try {
        const response = await ProfileService.updateUserProfile(
          data.name,
          data.email,
          baseFile,
          data.address1,
          data.address2,
          data.city,
          data.state,
          data.country,
          data.countrytype,
          data.pinCode,
          data.language,
          data.phoneNumber
        )
        const result = await response;
        if (result?.status) {
          setUserImg(result.result.imageThumbPath)
        }
        else {
          setProfileMessage(result?.errors?.[0]?.message)
          // setTimeout(() => {
          //   setProfileMessage("");
          //   // setData({...data.phoneNumber:""})
          //   window?.location?.reload()
          // }, 10000);
        }
        // setHide((x) => !x);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // Hide loader after fetching
        // window?.location?.reload()
      }
    }

    updateData();
    // handleSubmit()

    setTimeout(() => {
      setProfileMessage("");
      setData((d) => ({ ...d, phoneNumber: "" }));
    }, 10000);

    return; // stop execution
  }

  const location = useLocation();
  const state = location.state as LocationState;
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

useEffect(() => {
  if (state?.inputName === "name" || state?.inputName === "email" || state?.inputName === "phone") {
    setHide(true);
  }
}, [state]);

 useEffect(() => {
  if (hide) {
    const timer = setTimeout(() => {
      if (state?.inputName === "name") {
        nameRef.current?.focus();
      } else if (state?.inputName === "email") {
        emailRef.current?.focus();
      } else if (state?.inputName === "phone") {
        phoneRef.current?.focus();
      }
    }, 100);
    return () => clearTimeout(timer);
  }
}, [hide, state]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!UserIdentity) return;
        const response = await ProfileService.getProfile(_get_i18Lang())
        const res = await response;

        localStorage.setItem("UserName", res.result?.name)
        localStorage.setItem("Phone", res.result?.phoneNumber)
        localStorage.setItem("Email", res.result?.email)
        // localStorage.setItem("Image", res.result.imageThumbPath)
        setData({
          ...data,
          name: res.result.name,
          phoneNumber: res.result.phoneNumber,
          email: res.result?.email,
          address1: res?.result?.address?.address1,
          address2: res?.result?.address?.address2,
          country: res?.result?.address?.country,
          state: res?.result?.address?.state,
          city: res?.result?.address?.city,
          pinCode: res?.result?.address?.pinCode,
          displaycity: res?.result?.addressDisplay?.city,
          displaycountry: res?.result?.addressDisplay?.country,
          displaystate: res?.result?.addressDisplay?.state,
        });
        setUserImg(res.result.imagePath)
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // Hide loader after fetching
      }
    }
    fetchData();
  }, [i18n.language, userImg]);

  useEffect(() => {
    setRefresh(false);
    ProfileService.getCountry(_get_i18Lang())
      .then((res: any) => {
        setCountrys(res.result);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [refresh, i18n.language]);

  useEffect(() => {
    setRefresh(false);
    ProfileService.getState(_get_i18Lang())
      .then((res) => {
        const temporaryData = [{ id: 0, name: t("Select_state_tr") }, ...res?.result];
        setStates(temporaryData);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, [refresh, i18n.language]);

  useEffect(() => {
    setRefresh(false);
    if (data?.state && states) {
      let stateId = states?.find(
        (state: any) => state?.name === data?.state
      )?.id;
      if (stateId) {
        getDistrict(stateId);
        // getDistrict(data?.state)
      }
    }
  }, [data?.state, refresh, i18n.language]);

  const SignInMode: any = localStorage.getItem("signInMode")

  const fixedUserId: any = localStorage.getItem("fixedUserId")

  return (
    <div>
      <div
        className="breadcrumbs-head newcontainer"
        style={{
          width: "100%",
          marginTop: "-175px",
          background: "none",
          backgroundColor: "#ffedbc",
          height: "240px",
          borderBottom: "2px solid #fff",
          paddingTop: 0,
        }}
      >
        <div className="breadcrumbs">
          <div
            className="containers"
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "rgb(209, 21, 1)",
              top: "155px",
              fontFamily: "ChanakyaUniBold"
            }}
          >
            {t("Profile_tr")}
            <div
              style={{
                fontSize: "19px",
                fontWeight: 600,
                color: "#2d2a29",
                marginTop: "-8px",
              }}
            >
              <Link style={{ marginRight: "4px", color: "#2d2a29" }} to="/">
                {t("Home_tr")}
              </Link>
              <span style={{ color: "#2d2a29" }}>/ {t("Profile_tr")}</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="newcontainer"
        style={{
          backgroundColor: "#fffaf0",
          padding: "25px 0px 3% 0",
          marginTop: 0,
        }}
      >
        {/* {reset ? */}
        <div className="containers">
          <div className="row">
            <ProfileSidePanel color={colors} ImageOfUser={image} />
            <div className="col-9">
              <div
                className="tab-content"
                id="nav-tabContent"
                style={{ boxShadow: "0 0 7px 1px #f5deb1" }}
              >
                <div
                  className="tab-pane fade show active"
                  id="e-books"
                  role="tabpanel"
                  style={{ overflow: "hidden" }}
                  aria-labelledby="e-books-tab"
                >
                  <div className="tab-row">
                    <div className="tabscroll" style={{ width: "100%", display: "block" }}>
                      <div
                        style={{
                          padding: "10px 20px",
                          boxShadow: "0 0 7px 1px #f5deb1!important",
                          height: hide ? "40%" : "18%",
                          fontFamily: "ChanakyaUni",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                          }}
                        >
                          <h2
                            style={{
                              fontFamily: "ChanakyaUni",
                              fontWeight: 700,
                              fontStyle: "normal",
                              color: "#b42a38",
                              fontSize: "26px",
                              margin: "0 0 15px",
                            }}
                          >
                            {t("personal_information_date_tr")}
                          </h2>
                          <div
                            style={{ cursor: "pointer", height: 0 }}
                            onClick={() => {
                              setHide((x) => !x);
                            }}
                          >
                            {hide ? (
                              <img
                                src={BackArrow}
                                alt="BackArrow"
                                height="21px"
                                style={{ marginRight: "5px" }}
                              />
                            ) : (
                              <img
                                src={EditIcon}
                                alt="EditIcon"
                                height="21px"
                              />
                            )}
                          </div>
                        </div>
                        <div style={{ display: "grid", float: "left" }}>
                          <div
                            style={{
                              width: "215px",
                              float: "left",
                              height: hide ? "145px" : "619px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              display: "inline-block",
                              verticalAlign: "middle",
                            }}
                          >
                            {UserIdentity ?
                              <img
                                src={baseFile || userImg}
                                alt="Selected Profile"
                                style={{ width: '140px' }}
                              />
                              :
                              <img
                                id="userimg"
                                src={UserWhite}
                                className="nousericon"
                                alt="user"
                                style={{ width: "40px", height: "40px" }}
                              />
                            }

                          </div>
                          <div
                            style={{
                              display: hide ? "block" : "none",
                              height: hide ? "474px" : "0",
                            }}
                          >
                            <input type="file" accept=".bmp, .jpg, .png" onChange={handleImageChange} style={{ color: "transparent" }} />
                            {fileName && (
                              <p style={{ marginTop: "6px", fontSize: "16px", fontWeight: "500" }}>
                                Selected File: {fileName.length > 30 ? fileName.slice(0, 20) + "..." : fileName}
                              </p>
                            )}

                            <p style={{ color: "red", marginTop: "8px", fontSize: "18px", width: "180px", fontFamily: 'ChanakyaUniBold' }}>{errorMsg}</p>
                          </div>
                        </div>
                        <div>
                          <form>
                            <div className="inputDiv">
                              <h6
                                className="inputBoxHeading"
                                style={{ width: "115px" }}
                              >
                                {t("Name_tr")}
                              </h6>
                              <input
                                value={data.name}
                                disabled={!hide}
                                 ref={nameRef}
                                className="inputBoxStyle"
                                style={{ color: hide ? "#000" : "#ff731f" }}
                                onChange={(evt: any) => {
                                  let value = evt.target.value;
                                  setData((d: IUserModel) => ({
                                    ...d,
                                    name: value!,
                                  }));
                                }}
                              />
                            </div>

                            <div className="inputDiv">
                              <h6
                                className="inputBoxHeading"
                                style={{ width: "25%" }}
                              >
                                {t("Mobile_No_tr")}
                              </h6>
                              <div>

                                <input
                                  disabled={!hide || SignInMode === "1" || SignInMode === "3" && fixedUserId === "phone"}
                                  type="text"
                                  inputMode="numeric"
                                  className="inputBoxStyle"
                                  style={{ color: hide ? "#000" : "gray", width: "485px" }}
                                  value={data?.phoneNumber}
                                  onBlur={handleBlur}
                                  autoFocus={state?.inputName === "phone"}
                                  ref={phoneRef}
                                  onChange={(e: any) => {
                                    // let value = evt.target.value;
                                    let value = e.target.value.replace(/[^0-9]/g, "")
                                    if (
                                      value !== undefined &&
                                      value.length !== 11
                                    ) {
                                      setData((d: any) => ({
                                        ...d,
                                        phoneNumber: value!,
                                      }));
                                    }
                                  }}
                                />
                                {localStorage.getItem("fixedUserId") === "email" && (
                                  <small
                                    style={{ color: "red", fontSize: "18px" }}
                                  >
                                    {profileMessage}
                                  </small>
                                )}
                              </div>
                            </div>

                            <div className="inputDiv">
                              <h6
                                className="inputBoxHeading"
                                style={{ width: "23%" }}
                              >
                                {t("E_Mail_tr")}
                              </h6>
                              {/* { LocalEmail ?
                                <label className="contactContent" style={{ width: "500px", height: "35px", padding: "4px 0 0 15px", background: "#efefef" }}>{LocalEmail || t("E_Mail_tr")}</label>
                                : */}
                              <div>
                                <input
                                  disabled={!hide || SignInMode === "2" || SignInMode === "3" && fixedUserId === "email"}
                                  className="inputBoxStyle"
                                  value={data.email}
                                  style={{ color: hide ? "#000" : "gray", width: "485px" }}
                                  onBlur={handleBlur}
                                  ref={emailRef}
                                  onChange={(evt: any) => {
                                    let value = evt.target.value;
                                    setData((d: IUserModel) => ({
                                      ...d,
                                      email: value!,
                                    }));
                                  }}
                                />
                                <div>
                                  {localStorage.getItem("fixedUserId") === "phone" && (
                                    <small
                                      style={{ color: "red", fontSize: "18px" }}
                                    >
                                      {profileMessage}
                                    </small>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div
                              className="inputDiv"
                              style={{ display: hide ? "none" : "flex" }}
                            >
                              <h6
                                className="inputBoxHeading"
                                style={{ width: "117px" }}
                              >
                                {t("Address_tr")}
                              </h6>
                              <div
                                style={{
                                  color: hide ? "#000" : "#ff731f",
                                  lineHeight: "25px",
                                  width: "500px",
                                  height: "110px",
                                  fontSize: "21px",
                                  border: "1px solid gray",
                                  borderRadius: "4px",
                                  padding: "5px 0 0 6px",
                                }}
                              >
                                <p style={{ margin: 0, fontSize: "21px" }}>
                                  {data.address1}
                                </p>

                                <p style={{ margin: 0, fontSize: "21px" }}>
                                  {data.address2}
                                </p>
                                <div
                                  style={{ display: "flex", height: "23px" }}
                                >
                                  <p
                                    style={{
                                      margin: "0 10px 0 0",
                                      fontSize: "21px",
                                    }}
                                  >
                                    {data?.displaycity}
                                  </p>
                                  <p style={{ marginRight: "10px" }}>
                                    {data?.displaystate}
                                  </p>
                                  <p>{data.pinCode}</p>
                                </div>
                                <p style={{ margin: 0, fontSize: "21px" }}>
                                  {data.displaycountry}
                                </p>
                              </div>
                            </div>

                            {hide && (
                              <>
                                <div className="inputDiv">
                                  <h6
                                    className="inputBoxHeading"
                                    style={{ width: "117px" }}
                                  >
                                    {t("Address_1_tr")}
                                  </h6>
                                  <input
                                    className="inputBoxStyle"
                                    value={data.address1}
                                    onChange={(evt: any) => {
                                      let value = evt.target.value;
                                      setData((d: any) => ({
                                        ...d,
                                        address1: value!,
                                      }));
                                    }}
                                  />
                                </div>

                                <div className="inputDiv">
                                  <h6
                                    className="inputBoxHeading"
                                    style={{ width: "117px" }}
                                  >
                                    {t("Address_2_tr")}
                                  </h6>
                                  <input
                                    className="inputBoxStyle"
                                    value={data.address2}
                                    onChange={(evt: any) => {
                                      let value = evt.target.value;
                                      setData((d: any) => ({
                                        ...d,
                                        address2: value!,
                                      }));
                                    }}
                                  />
                                </div>

                                <div className="inputDiv">
                                  <h6
                                    className="inputBoxHeading"
                                    style={{ width: "117px" }}
                                  >
                                    {t("Country_tr")}
                                  </h6>
                                  <select
                                    className="inputBoxStyle"
                                    value={data.country}
                                    onChange={(e) => {
                                      setData((d: IUserModel) => ({
                                        ...d,
                                        country: e.target.value,
                                      }));
                                    }}
                                  >
                                    {countrys.map((country: any) => {
                                      return (
                                        <option key={country?.id} value={country.name}>
                                          {country.name}
                                        </option>
                                      );
                                    })}
                                  </select>
                                </div>

                                <div className="inputDiv">
                                  <h6
                                    className="inputBoxHeading"
                                    style={{ width: "117px" }}
                                  >
                                    {t("State_tr")}
                                  </h6>
                                  <select
                                    className="inputBoxStyle"
                                    defaultValue={"Select a State"}
                                    value={data?.state}
                                    onChange={(e) => {
                                      setData((d: IUserModel) => ({
                                        ...d,
                                        state: e.target.value,
                                      }));
                                    }}
                                  >
                                    {states?.map((state: any) => {
                                      return (
                                        <option key={state?.id}
                                          value={state?.name}
                                          placeholder="select state">
                                          {state.name}
                                        </option>
                                      );
                                    })}
                                  </select>
                                </div>

                                <div className="inputDiv">
                                  <h6
                                    className="inputBoxHeading"
                                    style={{ width: "117px" }}
                                  >
                                    {t("City_tr")}
                                  </h6>
                                  <select
                                    disabled={!data?.state || data?.state === "0"}
                                    className="inputBoxStyle"
                                    value={data?.city}
                                    onChange={(e) => {
                                      setData((d: IUserModel) => ({
                                        ...d,
                                        city: e.target.value,
                                      }));
                                    }}
                                  >
                                    {district?.map((district: any) => {
                                      return (
                                        <option key={district?.id} value={district.name}>
                                          {district.name}
                                        </option>
                                      );
                                    })}
                                  </select>
                                </div>

                                <div className="inputDiv">
                                  <h6
                                    className="inputBoxHeading"
                                    style={{ width: "117px" }}
                                  >
                                    {t("PinCode_tr")}
                                  </h6>
                                  <input
                                    className="inputBoxStyle"
                                    type="number"
                                    maxLength={6}
                                    size={6}
                                    value={data.pinCode}
                                    onChange={(evt: any) => {
                                      let value = evt.target.value;
                                      let valueLength = evt?.target?.value?.length <= 6
                                      if (valueLength) {
                                        setData((d: any) => ({
                                          ...d,
                                          pinCode: value!,
                                        }));
                                      }
                                    }}
                                  />
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    handleUpdate()
                                  }}
                                  style={{
                                    fontFamily: "ChanakyaUni,NalandaTim,Tunga",
                                    cursor: "pointer",
                                    color: "#fff",
                                    backgroundColor: "#ff4e2a",
                                    border: "1px solid #ff4e2a",
                                    outline: "none",
                                    fontSize: "20px",
                                    padding: "8px 28px 4px",
                                    borderRadius: "4px",
                                    marginTop: "12px",
                                  }}
                                >
                                  {loading ? <Loader loading={loading} /> : t("Save_tr")}
                                </button>
                              </>
                            )}
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* : <Loading /> } */}
        {/* <Modal show={showSuccess} style={{ borderRadius: "15px" }}>
          <Modal.Header
            aria-labelledby="mySmallModalLabel"
            aria-hidden="true"
            style={{ border: "none" }}
          >
            <Modal.Title style={{ color: "orange" }}>
              {t("thank_you_tr")}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ textAlign: "center", padding: "0", margin: "0" }}>
            <div>
              <label style={{ fontSize: "25px", margin: "0" }}>
                {currentLanguage === "hindi" ? (
                  <label style={{ margin: "0" }}>
                    आपकी प्रोफ़ाइल सफलतापूर्वक अपडेट कर दी गयी है।
                  </label>
                ) : (
                  <label style={{ margin: "0" }}>
                    Your profile has been successfully updated.
                  </label>
                )}
              </label>
            </div>
          </Modal.Body>
          <Modal.Footer style={{ border: "none" }}>
            <Button
              onClick={() => {
                setShowSuccess(false);
                window?.location?.reload()
              }}
              variant="secondary"
            >
              {t("close_tr")}
            </Button>
          </Modal.Footer>
        </Modal> */}
      </div>
    </div >
  );
};

export default Profile;
