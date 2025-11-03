/* eslint-disable react-hooks/exhaustive-deps */
import { useTranslation } from "react-i18next";
import React, { useEffect } from "react";
import TermsOfUseService from "../Services/OnePageServices";
import "../Styles/About.css";
import i18n, { _get_i18Lang } from "../i18n";
import { Link } from "react-router-dom";
import Loader from "./Loader";

const TermsOfUse = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = React.useState(false);
  const [tearms, setTearms] = React.useState({
    __html: "",
  });

  function createMarkup() {
    return { __html: tearms.__html };
  }

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const response = await TermsOfUseService.getTermsOfUseData(_get_i18Lang())
        const result = await response;
        if (result?.status) {
          setTearms({ __html: result.result.content });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // Hide loader after fetching
      }
    }
    fetchData();
  }, [i18n.language]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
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
            {t("Terms_of_Use_tr")}
            <div
              style={{
                fontSize: "19px",
                fontWeight: 600,
                color: "#2d2a29",
                marginTop: "-8px",
              }}
            >
              <Link style={{ marginRight: "8px", color: "#2d2a29" }} to="/">
                {t("Home_tr")}
              </Link>
              <label> / {t("Terms_of_Use_tr")}</label>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          userSelect: "none",
          backgroundColor: "#fff",
          padding: "9px 0 3% 0",
        }}
      >
        <div className="container">
          {tearms && tearms.__html.length > 0 ? (
            <div className="tearmsuse">
              <p
                style={{
                  padding: 0,
                  fontSize: "16px",
                  fontFamily: "ChanakyaUni",
                }}
                dangerouslySetInnerHTML={createMarkup()}
              ></p>
            </div>
          ) : (
            <div className="ebooks-category resultnotfound">
              {loading && <Loader loading={loading} />}
              {t("result_not_found_tr")}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
export default TermsOfUse;
