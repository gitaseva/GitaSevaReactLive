import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import gitalogo from "../Images/logo_Main.png";
import IndianFlag from "../Images/flag-India.png";
import UKFlag from "../Images/flag-uk.png";
import arrowdown from "../assets/img/dropdown-whiteIcon.png";
import arrowdownblack from "../assets/img/dropdownblack.svg";
import i18n, { _get_i18Lang } from "../i18n";

const MaintencePage = () => {
  const { t } = useTranslation();
  const dropdownRef: any = useRef(null);
  // const shlokas = [
  //   {
  //     sanskrit: ["कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।", "मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥"],
  //     hindi: ["तुम्हारा अधिकार केवल कर्म करने में है, फलों में कभी नहीं।", "इसलिए कर्मों के फल को मत चाहो, और न ही कर्म न करने में तुम्हारी आसक्ति हो।"],
  //   },

  //   {
  //     sanskrit: ["यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।", "अभ्युत्थानमधर्मस्य तदाऽऽत्मानं सृजाम्यहम्॥"],
  //     hindi: ["हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है", "तब-तब मैं स्वयं को प्रकट करता हूँ।"],
  //   },

  //   {
  //     sanskrit: ["परित्राणाय साधूनां विनाशाय च दुष्कृताम्।", "धर्मसंस्थापनार्थाय सम्भवामि युगे युगे॥"],
  //     hindi: ["सज्जनों की रक्षा के लिए, दुष्टों के विनाश के लिए,", "और धर्म की स्थापना के लिए मैं युग-युग में अवतार लेता हूँ।"],
  //   },

  //   {
  //     sanskrit: ["देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा।", "तथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति॥"],
  //     hindi: ["जिस प्रकार इस शरीर में बाल्य, यौवन और वृद्धावस्था आती है,", "उसी प्रकार मृत्यु के बाद आत्मा दूसरे शरीर को प्राप्त करती है — ज्ञानी पुरुष (जो भ्रमित नहीं होता) इस बात से मोह नहीं करता ।"],
  //   },

  //   {
  //     sanskrit: ["न जायते म्रियते वा कदाचित्नायं भूत्वा भविता वा न भूयः।", "अजो नित्यः शाश्वतोऽयं पुराणोन हन्यते हन्यमाने शरीरे॥"],
  //     hindi: ["आत्मा कभी जन्म नहीं लेती और न ही कभी मरती है। वह न तो उत्पन्न हुई है, न होगी।", "वह अजन्मा, नित्य, शाश्वत और पुरातन है। शरीर के मारे जाने पर भी आत्मा नही मरती।"],
  //   },

  //   {
  //     sanskrit: ["एवं प्रवर्तितं चक्रं नानुवर्तयतीह य:।", "अघायुरिन्द्रियारामो मोघं पार्थ स जीवति॥"],
  //     hindi: ["जो इस सृष्टि के चक्र को नहीं अपनाता,", "वह इंद्रियों के सुखों में लिप्त होकर व्यर्थ ही जीता है और पाप का भागी बनता है।"],
  //   },

  //   {
  //     sanskrit: ["उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।", "आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मन:॥"],
  //     hindi: ["मनुष्य को अपने द्वारा ही अपने को ऊपर उठाना चाहिए, न कि अपने को नीचे गिराना चाहिए।", "क्योंकि आत्मा ही उसका मित्र है और आत्मा ही उसका शत्रु भी है।"],
  //   },

  //   {
  //     sanskrit: ["यस्मान्नोद्विजते लोको लोकान्नोद्विजते च य:।", "हर्षामर्षभयोद्वेगैर्मुक्तो य: स च मे प्रिय:॥"],
  //     hindi: ["जिससे संसार विचलित नहीं होता और जो स्वयं भी संसार से विचलित नहीं होता,", "जो हर्ष, अमर्ष, भय और उद्वेग से रहित है – वह मुझे प्रिय है।"],
  //   },

  //   {
  //     sanskrit: ["सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।", "अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुच:॥"],
  //     hindi: ["सभी धर्मों को छोड़कर केवल मेरी शरण में आओ।", "मैं तुम्हें सभी पापों से मुक्त कर दूँगा — शोक मत करो।"],
  //   },

  //   {
  //     sanskrit: ["अहमात्मा गुडाकेश सर्वभूताशयस्थित:।", "अहमादिश्च मध्यं च भूतानामन्त एव च॥"],
  //     hindi: ["हे अर्जुन! मैं आत्मा हूँ, जो सभी जीवों के हृदय में स्थित है।", "मैं ही सब प्राणियों का आदि, मध्य और अंत हूँ।"],
  //   },
  // ];

  // const SLIDE_INTERVAL = 4000;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  // useEffect(() => {
  //   const interval = setInterval(() => {

  //     // Wait for animation duration before changing index
  //     setCurrentIndex((prev) => (prev + 1) % shlokas.length);
  //   }, 40000);

  //   return () => clearInterval(interval);
  // }, []);
  const [hoveredLang, setHoveredLang] = useState<any>(null);
  const [showLang, setShowLang] = useState<boolean>(false);

  function toggleLang() {
    setShowLang((wasOpened) => !wasOpened);
  }

  function changeLocale(l: string) {
    i18n.changeLanguage(l);
    localStorage.setItem("lan", _get_i18Lang());
    localStorage.setItem("locale", l);
    if (localStorage.getItem("locale") === "en") {
      $(".select-lang").removeClass("langwidth");
    } else {
      $(".select-lang").addClass("langwidth");
    }
  }

  return (
    <div>
      <div className="gst-header" style={{ display: "flex", justifyContent: "space-evenly" }}>
        <img src={gitalogo} alt="gstlogo" />
        <div style={{ marginTop: "3%" }}>
          <div
            className="allCatSearch"
            style={{
              padding: "2px 10px 0 6px",
              borderRadius: "4px",
              width: "120px",
              border: "none",
              cursor: "pointer",
              marginLeft: "12px",
              display: "flex",
              justifyContent: "space-between",
              backgroundColor: "#FFA54F",
              color: "#FFFFFF",

            }}
            onClick={toggleLang}
          >
            {localStorage.getItem("locale") === "hi" ? (
              <>
                <img
                  src={IndianFlag}
                  alt=""
                  style={{ margin: "0 8px 0 2px", borderRadius: "5px" }}
                />{" "}
                हिन्दी
              </>
            ) : (
              <>
                <img
                  src={UKFlag}
                  alt=""
                  style={{ margin: "0 8px 0 2px", borderRadius: "5px" }}
                />{" "}
                English
              </>
            )}
            <img
              src={arrowdown}
              alt="arrowdown"
              style={{
                width: "25px",
                filter: "drop-shadow(0 0 2px white)",
              }}
            />
          </div>
          <div>
            {showLang && (
              <div
                ref={dropdownRef}
                className="dropdownstyle"
                style={{
                  position: "absolute",
                  zIndex: 1,
                  left: '68%',
                  top: '38%',

                }}
              >
                <div
                  className="activelang"
                  style={{
                    margin: "25px 0 0 0",
                    border: "1px solid gray",
                    textAlign: "center",
                    width: "110px",
                    backgroundColor:
                      hoveredLang === "हिन्दी" ? "#A13316" : "#FDEBCB", // lighter on hover
                    cursor: "pointer",
                    display: "flex",
                  }}
                  onClick={() => {
                    setShowLang(false);
                    changeLocale("hi");
                  }}
                  onMouseEnter={() => setHoveredLang("हिन्दी")}
                  onMouseLeave={() => setHoveredLang(null)}
                >
                  <img
                    src={IndianFlag}
                    style={{
                      width: "30%",
                      margin: "0 5px",
                      borderRadius: "5px",
                    }}
                    alt="india-flag"
                  />
                  <p
                    style={{
                      color:
                        hoveredLang === "हिन्दी" ? "#fff" : "#822F1A",
                    }}
                  >
                    हिन्दी
                  </p>
                </div>
                <div
                  className="activelang"
                  style={{
                    marginTop: "-4px",
                    border: "1px solid gray",
                    textAlign: "center",
                    backgroundColor:
                      hoveredLang === "English" ? "#A13316" : "#FDEBCB", // lighter on hover
                    cursor: "pointer",
                    width: "110px",
                    display: "flex",
                  }}
                  onClick={() => {
                    setShowLang(false);
                    changeLocale("en");
                  }}
                  onMouseEnter={() => setHoveredLang("English")}
                  onMouseLeave={() => setHoveredLang(null)}
                >
                  <img
                    src={UKFlag}
                    style={{
                      width: "30%",
                      margin: "0 5px",
                      borderRadius: "5px",
                    }}
                    alt="india-flag"
                  />
                  <p
                    style={{
                      color:
                        hoveredLang === "English" ? "#fff" : "#822F1A",
                    }}
                  >
                    English
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="text-center gst-homebg-image" style={{ padding: "7% 0" }}>
        <div style={{
          backgroundColor: "rgba(255, 255, 255, 0.75)",
          margin: "0 20%",
          borderRadius: "10px",
          padding: "22px 0px"
        }}>
          {/* <div style={{ display: "ruby" }}> */}
          {/* <img src={OmImg} alt="MaintenceIcon" style={{ width: "5%", height: "15%" }} /> */}
          <h1 className="text-4xl" style={{ padding: "25px 0", color: "#9e1111", fontWeight: "600" }}>Under Maintenance</h1>
          {/* <img src={OmImg} alt="MaintenceIcon" style={{ width: "5%", height: "15%" }} /> */}
          {/* </div>/ */}
          <p className="text-lg" style={{ fontSize: "30px", color: "#2f2f2f", margin: localStorage.getItem("lan") === "hindi" ? "4% 0" : "2% 0" }}>
            {t("under-mentence_tr")}
          </p>
          {/* <p style={{ fontSize: "20px" }}>Team - GitaSeva Trust</p> */}
          <div style={{
            padding: "4% 0",
            // border: "1px solid #fff",
            // margin: "0 30%",
            // borderRadius: "10px"
          }}>

            <h3 style={{ color: "#9e1111" }}>
              कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। <br />
              मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥</h3>

            {/* {shlokas[currentIndex].sanskrit.map((line, idx) => (
              <h3 key={idx} style={{ color: "#9e1111" }}>{line}</h3>
            ))} */}

            {/* <h5>अनुवाद : </h5>
            {shlokas[currentIndex].hindi.map((line, idx) => (
              <h4 key={idx} style={{ color: "#9e1111" }}>{line}</h4>
            ))} */}


          </div>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          color: "#3f220d",
          fontSize: "13px",
          fontFamily: "Arial",
          padding: "25px 13px 5px 15px",
          backgroundColor: "#fee3a3",
          borderTop: "1px solid #fff2d3",
        }}
      >
        <p
          className="gst-copyright"
          style={{
            fontSize: "12px", /* Might look okay on some smaller screens */
          }}
        >
          © Copyright
          <span style={{ margin: "0 2px" }}> | </span>
          <span style={{ color: "#fe7921" }}>Gita Seva Trust</span>
          <span style={{ margin: "0 3px" }}> | </span>
          All Rights Reserved 2017 - {new Date().getFullYear()}
          <span
            style={{
              /* This will likely cause issues on smaller screens */
              paddingLeft: "10px",
              display: "block", /* Trying to force stacking, but not dynamic */
              marginTop: "5px",
            }}
          >
            Web Developed & Managed By:
            <a
              href="https://gitaseva.org/"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Gita Seva Trust
            </a>
          </span>
        </p>
      </div>
    </div>
  );
};
export default MaintencePage;