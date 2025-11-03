import { useTranslation } from "react-i18next";
import "../Styles/Epub.css";
import { useState, useEffect, useRef } from "react";
import { EpubReader } from "../Components/EpubReader";
import * as CryptoJS from "crypto-js";
import { useLocation, useNavigate, Link, useParams } from "react-router-dom";
import $, { data } from "jquery";
import EpubServices from "../Services/Epub";
import plus from "../Images/plus.svg";
import min from "../Images/min.svg";
import reload from "../Images/refresh.svg";
import close from "../Images/close.svg";
import BooksService from "../Services/Books";
import VivekService from "../Services/Vivekvani";
import KalyansServices from "../Services/Kalyan";
import KalpataruServices from "../Services/Kalpataru";
import GeetGovindServices from "../Services/GeetGovind";
import VideoService from "../Services/VideoPlayer"
import Login from "../Services/Login";
import { LogInModel } from "./LoginModel";

export enum BookContentType {
  books = "books",
  kalyan = "kalyan",
  kalpatru = "kalpatru",
  magazine = "magazine",
  vivek = "vivek",
}

interface bookmark {
  id: number;
  name: string;
  // Add other properties as needed
}

const EpubPage = () => {

  var signKey = localStorage.getItem("SignKey");

  var token = localStorage.getItem("Token");

  var userid = localStorage.getItem("UserId");

  var currentdate = new Date();

  var todayDate = currentdate
    .toISOString()
    .replace("T", " ")
    .substring(0, 16)
    .replace(".", "")
    .replace(":", "")
    .replace("-", "")
    .replace(" ", "")
    .replace("-", "");

  //= "624acfc1f84c9ee51564703f";
  //localStorage.getItem("UserId") == "" ? "" : localStorage.getItem("UserId");

  var url_file = "";
  var xhr = new XMLHttpRequest();
  const epubViewStyles = {
    viewHolder: {
      position: "relative",
      height: "100%",
      width: "100%",
    },
    view: {
      height: "100%",
    },
  };

  const [size, setSize] = useState<number | any>(100);
  const { slug } = useParams()

  let renditionRef = useRef<any>(undefined);

  const getSecureKey = (url: any) => {
    let securekey =
      userid +
      "|" +
      todayDate +
      "|" +
      decodeURI(url) +
      "|" +
      signKey +
      "|Website";

    var hash = CryptoJS?.HmacSHA256(securekey, signKey as any);
    securekey = CryptoJS?.enc?.Base64?.stringify(hash);
    return encodeURI(securekey);
  };

  const [page, setPage] = useState("");

  const [cfiresult, setcfi] = useState<any>("0");

  const tocRef = useRef<any>(undefined);

  const changeSize = (newSize: any) => {
    setSize(newSize);
  };

  const CurrentTheme = localStorage.getItem("epub-theme");

  const [colortheme, setTheme] = useState<any | String>(undefined);
  const [fontcolor, setFontColor] = useState<any | String>(undefined);
  const [themecolor, setThemeColor] = useState<any>(
    localStorage.getItem("epub-theme")
  );

  const [logIn, setLogIn] = useState<boolean>(false);

  const closeModal = () => {
    setLogIn(false);
  };

  const handleLoginStateChange = () => {
  };

  useEffect(() => {
    if (themecolor === "black") {
      localStorage.setItem("epub-theme", "black");
      $("#titlebar")?.removeClass("theme-grey");
      $("#titlebar")?.removeClass("theme-grey");
      $("#titlebar")?.removeClass("titlebar_color");
      $("#titlebar")?.addClass("theme-grey");

      $("#test-div")?.removeClass("theme-white");
      $("#test-div")?.removeClass("theme-ivory");
      $("#test-div")?.removeClass("theme-grey");
      $("#test-div")?.addClass("theme-black");

      $("#test-toc-div")?.removeClass("theme-white");
      $("#test-toc-div")?.removeClass("theme-ivory");
      $("#test-toc-div")?.removeClass("theme-grey");
      $("#test-toc-div")?.addClass("theme-black");

      $("#test-toc-div button")?.removeClass("theme-white");
      $("#test-toc-div button")?.removeClass("theme-ivory");
      $("#test-toc-div button")?.removeClass("theme-grey");
      $("#test-toc-div button")?.addClass("theme-black");

      $("#tocwidth")?.removeClass("theme-white");
      $("#tocwidth")?.removeClass("theme-ivory");
      $("#tocwidth")?.removeClass("theme-grey");
      $("#tocwidth")?.addClass("theme-black");

      renditionRef?.current?.themes?.default({
        // "p.TXT": { color: `${fontcolor}!important` },
        "*": {
          "-webkit-transition": "transform 0.5s ease",
          "-moz-transition": "tranform 0.5s ease",
          "-o-transition": "transform 0.5s ease",
          "-ms-transition": "transform 0.5s ease",
          transition: "transform 0.5s ease",
          "-webkit-touch-callout": "none",
          "-webkit-user-select": "none",
          "-khtml-user-select": "none",
          "-moz-user-select": "none",
          "-ms-user-select": "none",
          "user-select": "none",
        },
        body: {
          // background: "#000000",
          setFontColor: "#ffffff",
          "overflow-wrap": "break-word",
          hyphens: "auto",
        },
        html: {
          "-webkit-filter": "invert(1) hue-rotate(180deg)",
          filter: "invert(1) hue-rotate(180deg)",
        },
        img: {
          "-webkit-filter": "invert(1) hue-rotate(180deg)",
          filter: "invert(1) hue-rotate(180deg)",
        },
      });
    }
    else if (themecolor === "grey") {
      localStorage.setItem("epub-theme", "grey");
      $("#titlebar").removeClass("theme-grey");
      $("#titlebar").removeClass("theme-black");
      $("#titlebar").removeClass("titlebar_color");
      $("#titlebar").addClass("theme-black");

      $("#test-div").removeClass("theme-white");
      $("#test-div").removeClass("theme-ivory");
      $("#test-div").removeClass("theme-black");
      $("#test-div").addClass("theme-grey");

      $("#test-toc-div").removeClass("theme-white");
      $("#test-toc-div").removeClass("theme-ivory");
      $("#test-toc-div").removeClass("theme-black");
      $("#test-toc-div").addClass("theme-grey");

      $("#test-toc-div button").removeClass("theme-white");
      $("#test-toc-div button").removeClass("theme-ivory");
      $("#test-toc-div button").removeClass("theme-black");
      $("#test-toc-div button").addClass("theme-grey");

      $("#tocwidth").removeClass("theme-white");
      $("#tocwidth").removeClass("theme-ivory");
      $("#tocwidth").removeClass("theme-black");
      $("#tocwidth").addClass("theme-grey");
      renditionRef?.current?.themes?.default({
        // "p.TXT": { color: `${fontcolor}!important` },
        "*": {
          "-webkit-transition": "transform 0.5s ease",
          "-moz-transition": "tranform 0.5s ease",
          "-o-transition": "transform 0.5s ease",
          "-ms-transition": "transform 0.5s ease",
          transition: "transform 0.5s ease",
          "-webkit-touch-callout": "none",
          "-webkit-user-select": "none",
          "-khtml-user-select": "none",
          "-moz-user-select": "none",
          "-ms-user-select": "none",
          "user-select": "none",
        },
        body: {
          // background: "#464646",
          "overflow-wrap": "break-word",
          hyphens: "auto",
        },
        html: {
          "-webkit-filter": "invert(1) hue-rotate(180deg)",
          filter: "invert(1) hue-rotate(180deg)",
        },
        img: {
          "-webkit-filter": "invert(1) hue-rotate(180deg)",
          filter: "invert(1) hue-rotate(180deg)",
        },
      });
    }
    else if (themecolor === "ivory") {
      localStorage.setItem("epub-theme", "ivory");
      $("#titlebar").removeClass("theme-grey");
      $("#titlebar").removeClass("theme-black");
      $("#titlebar").removeClass("titlebar_color");
      $("#titlebar").addClass("titlebar_color");

      $("#test-div").removeClass("theme-white");
      $("#test-div").removeClass("theme-ivory");
      $("#test-div").removeClass("theme-black");
      $("#test-div").addClass("theme-ivory");

      $("#test-toc-div").removeClass("theme-white");
      $("#test-toc-div").removeClass("theme-ivory");
      $("#test-toc-div").removeClass("theme-black");
      $("#test-toc-div").addClass("theme-ivory");

      $("#test-toc-div button").removeClass("theme-white");
      $("#test-toc-div button").removeClass("theme-ivory");
      $("#test-toc-div button").removeClass("theme-black");
      $("#test-toc-div button").addClass("theme-ivory");

      $("#tocwidth").removeClass("theme-white");
      $("#tocwidth").removeClass("theme-ivory");
      $("#tocwidth").removeClass("theme-black");
      $("#tocwidth").addClass("theme-ivory");
      renditionRef?.current?.themes?.default({
        // "p.TXT": { color: `${fontcolor}!important` },
        "*": {
          "-webkit-transition": "transform 0.5s ease",
          "-moz-transition": "tranform 0.5s ease",
          "-o-transition": "transform 0.5s ease",
          "-ms-transition": "transform 0.5s ease",
          transition: "transform 0.5s ease",
          "-webkit-touch-callout": "none",
          "-webkit-user-select": "none",
          "-khtml-user-select": "none",
          "-moz-user-select": "none",
          "-ms-user-select": "none",
          "user-select": "none",
        },
        body: {
          // background: "#fffcda",
          "overflow-wrap": "break-word",
          hyphens: "auto",
        },
        html: {
          "-webkit-filter": "invert(0) hue-rotate(0)",
          filter: "invert(0) hue-rotate(0)",
        },
        img: {
          "-webkit-filter": "invert(0) hue-rotate(0)",
          filter: "invert(0) hue-rotate(0)",
        },
      });
    }
    else if (themecolor === "white") {
      localStorage.setItem("epub-theme", "white");
      $("#titlebar").removeClass("theme-grey");
      $("#titlebar").removeClass("theme-black");
      $("#titlebar").removeClass("titlebar_color");
      $("#titlebar").addClass("titlebar_color");

      $("#test-div").removeClass("theme-grey");
      $("#test-div").removeClass("theme-ivory");
      $("#test-div").removeClass("theme-black");
      $("#test-div").addClass("theme-white");

      $("#test-toc-div").removeClass("theme-grey");
      $("#test-toc-div").removeClass("theme-ivory");
      $("#test-toc-div").removeClass("theme-black");
      $("#test-toc-div").addClass("theme-white");

      $("#test-toc-div button").removeClass("theme-grey");
      $("#test-toc-div button").removeClass("theme-ivory");
      $("#test-toc-div button").removeClass("theme-black");
      $("#test-toc-div button").addClass("theme-white");

      $("#tocwidth").removeClass("theme-grey");
      $("#tocwidth").removeClass("theme-ivory");
      $("#tocwidth").removeClass("theme-black");
      $("#tocwidth").addClass("theme-white");
      renditionRef?.current?.themes?.default({
        // "p.TXT": { color: `${fontcolor}!important` },
        "*": {
          "-webkit-transition": "transform 0.5s ease",
          "-moz-transition": "tranform 0.5s ease",
          "-o-transition": "transform 0.5s ease",
          "-ms-transition": "transform 0.5s ease",
          transition: "transform 0.5s ease",
          "-webkit-touch-callout": "none",
          "-webkit-user-select": "none",
          "-khtml-user-select": "none",
          "-moz-user-select": "none",
          "-ms-user-select": "none",
          "user-select": "none",
        },
        body: {
          // background: "#ffffff",
          "overflow-wrap": "break-word",
          hyphens: "auto",
        },
        html: {
          "-webkit-filter": "invert(0) hue-rotate(0)",
          filter: "invert(0) hue-rotate(0)",
        },
        img: {
          "-webkit-filter": "invert(0) hue-rotate(0)",
          filter: "invert(0) hue-rotate(0)",
        },
      });
    }
  }, [CurrentTheme, colortheme, themecolor, localStorage.getItem('epub-theme')])

  const [toast, setToast] = useState<{ show: boolean, message: string }>({ show: false, message: '' })
  const { t } = useTranslation();

  const [lastName, setLastName] = useState("")

  const [savedBookMark, setSavedBookMark] = useState<boolean>(false)

  const [bookName, setBookName] = useState<string>("")

  const [showBKdata, setShowBKdata] = useState<bookmark[] | undefined | any>(
    undefined
  );

  const [showdata, setShowdata] = useState<boolean>(false);
  const [lengthofbkm, setLengthofbkm] = useState<boolean>(false);

  const locationDetail = useLocation();
  const state = locationDetail?.state as {
    bookDetailId: string;
    kalyanDetailId: string;
    kalpatrauDetailId: string;
    magazineDetailId: string;
    vivekvaniDetailId: string;
    bookName: string;
    chapterName: string;
    slug: string;
    type: BookContentType;
    titleName: string;
    location: string;
    reload: string;
  };

  const getUrlBytype = (type: BookContentType) => {
    let value = "";
    switch (type) {
      case BookContentType.books:
        value = `books/${state?.bookDetailId}`;
        break;
      case BookContentType.kalyan:
        value = `kalyans/${state?.kalyanDetailId}`;
        break;
      case BookContentType.kalpatru:
        value = `kalyanskalpataru/${state?.kalpatrauDetailId}`;
        break;
      case BookContentType.magazine:
        value = `MonthlyMagazines/${state?.magazineDetailId}`;
        break;
      case BookContentType.vivek:
        value = `vivekVanis/${state?.vivekvaniDetailId}`;
        break;
      default:
        break;
    }
    return value;
  };

  const [url, setUrl] = useState(
    `${process.env.REACT_APP_API_URL}/api/${getUrlBytype(
      state.type
    )}/epubstrem/`
  );

  const [location, setLocation] = useState<any>(undefined);

  const locationChanged = (epubcifi: any) => {
    setLocation(epubcifi)
    if (renditionRef?.current && tocRef?.current) {
      const { displayed, href } = renditionRef?.current?.location?.start;
      // console.log("renditionRef?.current?.location?.start", renditionRef?.current?.location?.start);
      // console.log("renditionRef?.current?.location?.start?.displayed?.page", renditionRef?.current?.location?.start?.displayed?.page);
      // console.log("renditionRef?.current", renditionRef?.current);

      const chapter = tocRef?.current?.find((item: any) => item?.href.includes(href));
      const index = renditionRef?.current?.location?.start?.index;
      if (index >= 0 && index < chapter?.length) {
        // console.log("chapter", chapter);
        // console.log("chapter[index]", chapter[index]);
        // console.log("chapter[index]?.label", chapter[index]?.label);
      } else {
        console.log("Index out of bounds");
      }

      setPage(
        `Page ${displayed?.page} of ${displayed?.total} in chapter ${chapter ? chapter?.label : "n/a"
        }`
      );
      // setFinalName(chapter ? chapter.label : undefined);
    }
  };

  useEffect(() => {
    const chapter = tocRef?.current
    const index = renditionRef?.current?.location?.start?.index;

    if (index >= 0 && index < chapter?.length || index - 1) {
      // console.log("Element", chapter[index]);
      // console.log("chapter", chapter);
      // console.log("index", index);
      // console.log("subitem", chapter[index]?.subitems?.index);

      // console.log("Element at index:", chapter[index]?.label);
      setFinalName(chapter[index]?.label);
      // console.log("subTitle", lastName);
    } else {
      console.log("Index out of bounds");
    }
    // console.log("Inner", cfiresult + "---->", size);

  }, [location, renditionRef?.current, tocRef?.current, cfiresult, size])

  // console.log("Outer", cfiresult + "---->", size);

  const head = {
    Authorization: "Bearer " + token,
    "X-Signature": getSecureKey(url),
    "X-Plateform": "1",
    "X-Value": todayDate,
  };

  function clickOnTheme(disp: boolean) {
    if (disp) {
      $("#divTheme").removeClass("hidetheme");
    } else {
      $("#divTheme").addClass("hidetheme");
    }
  }

  const GetLstPosition = (bookId: string) => {
    const positionKey = state?.bookDetailId
      ? "lastposition"
      : state?.kalyanDetailId
        ? "kalyanlastposition"
        : state?.kalpatrauDetailId
          ? "kalyankalpatarulastposition"
          : state?.magazineDetailId
            ? "monthlymagazinelastposition"
            : state?.vivekvaniDetailId
              ? "vivekvanilastposition"
              : "lastposition"; // Default

    EpubServices.getLastPosition(
      positionKey,
      state?.bookDetailId ||
      state?.kalyanDetailId ||
      state?.kalpatrauDetailId ||
      state?.magazineDetailId ||
      state?.vivekvaniDetailId
    ).then((res: any) => {
      debugger
      if (res.status && res.result) {
        debugger
        setcfi(res.result.cfi);
        setSize(Number(
          res?.result?.bookFontSize ??
          res?.result?.monthlyMagazineFontSize ??
          res?.result?.kalyanFontSize ??
          res?.result?.kalyanKalpataruFontSize ??
          res?.result?.vivekVaniFontSize ??
          100
        ))
      }
      if (res?.status) {
        EpubServices.refreshexpiredtoken(UserIdentity, 1, "").then((res) => {
          if (res?.status) {
            debugger
          }
        })
      }
    });
  }

  // useEffect(()=>{
  //   GetLstPosition("")
  // },[])

  const saveLstPositionAndClose = () => {
    const positionKey = state?.bookDetailId
      ? "lastposition"
      : state?.kalyanDetailId
        ? "kalyanlastposition"
        : state?.kalpatrauDetailId
          ? "kalyankalpatarulastposition"
          : state?.magazineDetailId
            ? "monthlymagazinelastposition"
            : state?.vivekvaniDetailId
              ? "vivekvanilastposition"
              : "lastposition"; // Default fallback

    const detailId =
      state?.bookDetailId ||
      state?.kalyanDetailId ||
      state?.kalpatrauDetailId ||
      state?.magazineDetailId ||
      state?.vivekvaniDetailId;

    EpubServices.SaveLastPositionAndClose(
      positionKey,  // ✅ Fixed key selection
      detailId,     // ✅ Ensured detail ID selection
      location,
      size
    ).then((res) => {
      // if (res.status) 
      //   localStorage.setItem("title", finalName)
    });
  }

  useEffect(() => {
    if (renditionRef.current) {
      renditionRef.current.themes.fontSize(`${size}%`);
    }
  }, [size]);

  useEffect(() => {
    setTimeout(() => {
      if (state?.location) {
        setLocation(state?.location)
        setLastName(state?.chapterName)
      }
      else {
        GetLstPosition(state?.bookDetailId);
        setLocation(cfiresult);
      }
      // location ? setLocation(state?.location) : setLocation(cfiresult);
      // navigate('/' + cfiresult, { replace: true });      
    }, 100);
  }, [state, cfiresult, state?.location]);

  useEffect(() => {
    clickOnTheme(false);
  }, []);

  const UserIdentity = localStorage.getItem("Token") as any;

  useEffect(() => {
    if (renditionRef.current) {
      renditionRef.current.themes.register("custom", {
        body: {
          // background: colortheme,
          // background: colortheme,
          color: fontcolor,
        },
      });
      renditionRef.current.themes.select("custom");
      if (themecolor === "black") {
        localStorage.setItem("epub-theme", "black");
        $("#titlebar").removeClass("theme-grey");
        $("#titlebar").removeClass("theme-grey");
        $("#titlebar").removeClass("titlebar_color");
        $("#titlebar").addClass("theme-grey");

        $("#test-div").removeClass("theme-white");
        $("#test-div").removeClass("theme-ivory");
        $("#test-div").removeClass("theme-grey");
        $("#test-div").addClass("theme-black");

        $("#test-toc-div").removeClass("theme-white");
        $("#test-toc-div").removeClass("theme-ivory");
        $("#test-toc-div").removeClass("theme-grey");
        $("#test-toc-div").addClass("theme-black");

        $("#test-toc-div button").removeClass("theme-white");
        $("#test-toc-div button").removeClass("theme-ivory");
        $("#test-toc-div button").removeClass("theme-grey");
        $("#test-toc-div button").addClass("theme-black");

        $("#tocwidth").removeClass("theme-white");
        $("#tocwidth").removeClass("theme-ivory");
        $("#tocwidth").removeClass("theme-grey");
        $("#tocwidth").addClass("theme-black");

        renditionRef?.current?.themes?.default({
          // "p.TXT": { color: `${fontcolor}!important` },
          "*": {
            "-webkit-transition": "transform 0.5s ease",
            "-moz-transition": "tranform 0.5s ease",
            "-o-transition": "transform 0.5s ease",
            "-ms-transition": "transform 0.5s ease",
            transition: "transform 0.5s ease",
            "-webkit-touch-callout": "none",
            "-webkit-user-select": "none",
            "-khtml-user-select": "none",
            "-moz-user-select": "none",
            "-ms-user-select": "none",
            "user-select": "none",
          },
          body: {
            // background: "#000000",
            setFontColor: "#ffffff",
            "overflow-wrap": "break-word",
            hyphens: "auto",
          },
          html: {
            "-webkit-filter": "invert(1) hue-rotate(180deg)",
            filter: "invert(1) hue-rotate(180deg)",
          },
          img: {
            "-webkit-filter": "invert(1) hue-rotate(180deg)",
            filter: "invert(1) hue-rotate(180deg)",
          },
        });
      } else if (themecolor === "grey") {
        localStorage.setItem("epub-theme", "grey");
        $("#titlebar").removeClass("theme-grey");
        $("#titlebar").removeClass("theme-black");
        $("#titlebar").removeClass("titlebar_color");
        $("#titlebar").addClass("theme-black");

        $("#test-div").removeClass("theme-white");
        $("#test-div").removeClass("theme-ivory");
        $("#test-div").removeClass("theme-black");
        $("#test-div").addClass("theme-grey");

        $("#test-toc-div").removeClass("theme-white");
        $("#test-toc-div").removeClass("theme-ivory");
        $("#test-toc-div").removeClass("theme-black");
        $("#test-toc-div").addClass("theme-grey");

        $("#test-toc-div button").removeClass("theme-white");
        $("#test-toc-div button").removeClass("theme-ivory");
        $("#test-toc-div button").removeClass("theme-black");
        $("#test-toc-div button").addClass("theme-grey");

        $("#tocwidth").removeClass("theme-white");
        $("#tocwidth").removeClass("theme-ivory");
        $("#tocwidth").removeClass("theme-black");
        $("#tocwidth").addClass("theme-grey");
        renditionRef?.current?.themes?.default({
          // "p.TXT": { color: `${fontcolor}!important` },
          "*": {
            "-webkit-transition": "transform 0.5s ease",
            "-moz-transition": "tranform 0.5s ease",
            "-o-transition": "transform 0.5s ease",
            "-ms-transition": "transform 0.5s ease",
            transition: "transform 0.5s ease",
            "-webkit-touch-callout": "none",
            "-webkit-user-select": "none",
            "-khtml-user-select": "none",
            "-moz-user-select": "none",
            "-ms-user-select": "none",
            "user-select": "none",
          },
          body: {
            // background: "#464646",
            "overflow-wrap": "break-word",
            hyphens: "auto",
          },
          html: {
            "-webkit-filter": "invert(1) hue-rotate(180deg)",
            filter: "invert(1) hue-rotate(180deg)",
          },
          img: {
            "-webkit-filter": "invert(1) hue-rotate(180deg)",
            filter: "invert(1) hue-rotate(180deg)",
          },
        });
      } else if (themecolor === "ivory") {
        localStorage.setItem("epub-theme", "ivory");
        $("#titlebar").removeClass("theme-grey");
        $("#titlebar").removeClass("theme-black");
        $("#titlebar").removeClass("titlebar_color");
        $("#titlebar").addClass("titlebar_color");

        $("#test-div").removeClass("theme-white");
        $("#test-div").removeClass("theme-ivory");
        $("#test-div").removeClass("theme-black");
        $("#test-div").addClass("theme-ivory");

        $("#test-toc-div").removeClass("theme-white");
        $("#test-toc-div").removeClass("theme-ivory");
        $("#test-toc-div").removeClass("theme-black");
        $("#test-toc-div").addClass("theme-ivory");

        $("#test-toc-div button").removeClass("theme-white");
        $("#test-toc-div button").removeClass("theme-ivory");
        $("#test-toc-div button").removeClass("theme-black");
        $("#test-toc-div button").addClass("theme-ivory");

        $("#tocwidth").removeClass("theme-white");
        $("#tocwidth").removeClass("theme-ivory");
        $("#tocwidth").removeClass("theme-black");
        $("#tocwidth").addClass("theme-ivory");
        renditionRef?.current?.themes?.default({
          // "p.TXT": { color: `${fontcolor}!important` },
          "*": {
            "-webkit-transition": "transform 0.5s ease",
            "-moz-transition": "tranform 0.5s ease",
            "-o-transition": "transform 0.5s ease",
            "-ms-transition": "transform 0.5s ease",
            transition: "transform 0.5s ease",
            "-webkit-touch-callout": "none",
            "-webkit-user-select": "none",
            "-khtml-user-select": "none",
            "-moz-user-select": "none",
            "-ms-user-select": "none",
            "user-select": "none",
          },
          body: {
            // background: "#fffcda",
            "overflow-wrap": "break-word",
            hyphens: "auto",
          },
          html: {
            "-webkit-filter": "invert(0) hue-rotate(0)",
            filter: "invert(0) hue-rotate(0)",
          },
          img: {
            "-webkit-filter": "invert(0) hue-rotate(0)",
            filter: "invert(0) hue-rotate(0)",
          },
        });
      } else if (themecolor === "white") {
        localStorage.setItem("epub-theme", "white");
        $("#titlebar").removeClass("theme-grey");
        $("#titlebar").removeClass("theme-black");
        $("#titlebar").removeClass("titlebar_color");
        $("#titlebar").addClass("titlebar_color");

        $("#test-div").removeClass("theme-grey");
        $("#test-div").removeClass("theme-ivory");
        $("#test-div").removeClass("theme-black");
        $("#test-div").addClass("theme-white");

        $("#test-toc-div").removeClass("theme-grey");
        $("#test-toc-div").removeClass("theme-ivory");
        $("#test-toc-div").removeClass("theme-black");
        $("#test-toc-div").addClass("theme-white");

        $("#test-toc-div button").removeClass("theme-grey");
        $("#test-toc-div button").removeClass("theme-ivory");
        $("#test-toc-div button").removeClass("theme-black");
        $("#test-toc-div button").addClass("theme-white");

        $("#tocwidth").removeClass("theme-grey");
        $("#tocwidth").removeClass("theme-ivory");
        $("#tocwidth").removeClass("theme-black");
        $("#tocwidth").addClass("theme-white");
        renditionRef?.current?.themes?.default({
          // "p.TXT": { color: `${fontcolor}!important` },
          "*": {
            "-webkit-transition": "transform 0.5s ease",
            "-moz-transition": "tranform 0.5s ease",
            "-o-transition": "transform 0.5s ease",
            "-ms-transition": "transform 0.5s ease",
            transition: "transform 0.5s ease",
            "-webkit-touch-callout": "none",
            "-webkit-user-select": "none",
            "-khtml-user-select": "none",
            "-moz-user-select": "none",
            "-ms-user-select": "none",
            "user-select": "none",
          },
          body: {
            // background: "#ffffff",
            "overflow-wrap": "break-word",
            hyphens: "auto",
          },
          html: {
            "-webkit-filter": "invert(0) hue-rotate(0)",
            filter: "invert(0) hue-rotate(0)",
          },
          img: {
            "-webkit-filter": "invert(0) hue-rotate(0)",
            filter: "invert(0) hue-rotate(0)",
          },
        });
      }
    }
    // return GetSignKey();
  }, [colortheme, fontcolor, state?.bookDetailId, cfiresult, CurrentTheme, themecolor, localStorage.getItem('epub-theme')]);

  const [finalName, setFinalName] = useState<string>('');

  const navigate = useNavigate();

  const BookId = state?.bookDetailId;
  const KalyanId = state?.kalyanDetailId;
  const KalpataruId = state?.kalpatrauDetailId;
  const MagazineId = state?.magazineDetailId;
  const VivekId = state?.vivekvaniDetailId;

  const closebutton = () => {
    if (BookId) {
      navigate(-1);
    }
    if (KalyanId) {
      navigate(`/kalyan/` + state.slug, {
        state: { kalyanId: state?.kalyanDetailId },
      });
    }
    if (KalpataruId) {
      navigate(`/kalyanakalpataru/` + state.slug, {
        state: { kalpatruId: state?.kalpatrauDetailId },
      });
    }
    if (MagazineId) {
      navigate(`/geetgovind/` + state.slug, {
        state: { MonthId: state?.magazineDetailId },
      });
    }
    if (VivekId) {
      navigate(`/vivekvani/` + state?.slug, {
        state: { vivekId: state?.vivekvaniDetailId },
      });
    }
  };

  const [bookmarkLimit] = useState(10); // Set the bookmark limit

  const SaveBookMark = async () => {
    // if (newItem.trim() !== '' && items.length < 10) { 
    if (showBKdata?.length < bookmarkLimit) {
      let res;
      if (state?.bookDetailId) {
        res = await EpubServices.savebookmark(
          "bookmarks",
          state?.bookDetailId,
          location,
          finalName || lastName
        );
      } else if (state?.kalyanDetailId) {
        res = await EpubServices.savebookmark(
          "kalyanbookmarks",
          state?.kalyanDetailId,
          location,
          finalName
        );
      } else if (state?.kalpatrauDetailId) {
        res = await EpubServices.savebookmark(
          "kalyankalpatarubookmarks",
          state?.kalpatrauDetailId,
          location,
          finalName
        );
      } else if (state?.magazineDetailId) {
        res = await EpubServices.savebookmark(
          "monthlymagazinebookmarks",
          state?.magazineDetailId,
          location,
          finalName
        );
      } else if (state?.vivekvaniDetailId) {
        res = await EpubServices.savevivekvanimark(
          // "vivekvanimarks",
          state?.vivekvaniDetailId,
          location,
          finalName
        );
      }

      if (res?.status) {
        setSavedBookMark(!savedBookMark);
        showNotification(localStorage.getItem("lan") === "hindi"
          ? "बुकमार्क को सफलतापूर्वक जोड़ा गया |"
          : "Bookmark added successfully")
      }
    } else {
      setSavedBookMark(!savedBookMark)
      showNotification(localStorage.getItem("lan") === "hindi"
        ? "आपने इस पुस्तक के लिए अधिकतम बुकमार्क सीमा पार कर ली है। नए जोड़ने के लिए कृपया कुछ बुकमार्क हटाएँ |"
        : "You have exceeded the maximum bookmark limit fir this book. Please delete a few to add new ones")
    }
  };

  const showNotification = (message: any) => {
    setToast({ show: true, message })
    const cleartimeout = setTimeout(() => {
      setToast({ show: false, message: "" })
    }, 2000); // Hide the notification after 2 seconds
    return () => clearTimeout(cleartimeout);
  };

  const RemoveBookMark = async () => {
    let res;
    if (state?.bookDetailId) {
      res = await EpubServices.removebookmark(
        "bookmarks",
        state?.bookDetailId,
        location
      )
    }
    if (state?.kalyanDetailId) {
      res = await EpubServices.removebookmark(
        "kalyanbookmarks",
        state?.kalyanDetailId,
        location
      )
    }
    if (state?.kalpatrauDetailId) {
      res = await EpubServices.removebookmark(
        "kalyankalpatarubookmarks",
        state?.kalpatrauDetailId,
        location
      )
    }
    if (state?.magazineDetailId) {
      res = await EpubServices.removebookmark(
        "monthlymagazinebookmarks",
        state?.magazineDetailId,
        location
      )
    }
    if (state?.vivekvaniDetailId) {
      res = await EpubServices.deletevivekmark(
        "vivekvanimarks",
        state?.vivekvaniDetailId,
        location
      )
    }

    if (res?.status) {
      setSavedBookMark(!savedBookMark);
      showNotification(localStorage.getItem("lan") === "hindi"
        ? "बुकमार्क को सफलतापूर्वक हटाया गया |"
        : "Bookmark removed successfully")
    }
  }

  const getSavedBook = () => {
    if (state.bookDetailId) {
      EpubServices.getbookmark(
        "bookmarks",
        state?.bookDetailId
      ).then((res: any) => {
        if (res.status) {
          setShowBKdata(res?.result);
          {
            res.result.length > 0
              ? setLengthofbkm(true)
              : setLengthofbkm(false);
          }
        }
      });
    }
    if (state?.kalyanDetailId) {
      EpubServices.getbookmark(
        "kalyanbookmarks",
        state?.kalyanDetailId
      ).then((res: any) => {
        if (res.status) {
          setShowBKdata(res?.result);
          {
            res.result.length > 0
              ? setLengthofbkm(true)
              : setLengthofbkm(false);
          }
        }
      });
    }
    if (state?.kalpatrauDetailId) {
      EpubServices.getbookmark(
        "kalyankalpatarubookmarks",
        state?.kalpatrauDetailId
      ).then((res: any) => {
        if (res.status) {
          setShowBKdata(res?.result);
          {
            res.result.length > 0
              ? setLengthofbkm(true)
              : setLengthofbkm(false);
          }
        }
      });
    }
    if (state?.magazineDetailId) {
      EpubServices.getbookmark(
        "monthlymagazinebookmarks",
        state?.magazineDetailId,
      ).then((res: any) => {
        if (res.status) {
          setShowBKdata(res?.result);
          {
            res.result.length > 0
              ? setLengthofbkm(true)
              : setLengthofbkm(false);
          }
        }
      });
    }
    if (state?.vivekvaniDetailId) {
      EpubServices.getvivekvanimark(
        state?.vivekvaniDetailId,
      ).then((res: any) => {
        if (res.status) {
          setShowBKdata(res?.result);
          {
            res.result.length > 0
              ? setLengthofbkm(true)
              : setLengthofbkm(false);
          }
        }
      });
    }
  }

  useEffect(() => {
    getSavedBook();
  }, [savedBookMark]);

  const handleDelete = async (dataCfi: any) => {
    let res;
    if (state?.bookDetailId) {
      res = await EpubServices.removebookmark(
        "bookmarks",
        state?.bookDetailId,
        dataCfi
      )
    }
    if (state?.kalyanDetailId) {
      res = await EpubServices.removebookmark(
        "kalyanbookmarks",
        state?.kalyanDetailId,
        dataCfi
      )
    }
    if (state?.kalpatrauDetailId) {
      res = await EpubServices.removebookmark(
        "kalyankalpatarubookmarks",
        state?.kalpatrauDetailId,
        dataCfi
      )
    }
    if (state?.magazineDetailId) {
      res = await EpubServices.removebookmark(
        "monthlymagazinebookmarks",
        state?.magazineDetailId,
        dataCfi
      )
    }
    if (state?.vivekvaniDetailId) {
      res = await EpubServices.deletevivekmark(
        "vivekvanimarks",
        state?.vivekvaniDetailId,
        dataCfi)
    }

    if (res?.status) {
      setSavedBookMark(!savedBookMark)
      showNotification(localStorage.getItem("lan") === "hindi"
        ? "बुकमार्क को सफलतापूर्वक हटाया गया |"
        : "Bookmark removed successfully")
    }
  };

  useEffect(() => {
    if (state?.bookDetailId) {
      BooksService.getCurrentBook(
        state?.bookDetailId,
        ""
      ).then((res: any) => {
        setBookName(res?.result?.name)
      });
    }
    if (state?.kalyanDetailId) {
      KalyansServices.getcurrentKalyan(
        state?.kalyanDetailId,
        ""
      ).then((res) => {
        setBookName(res?.result?.name)
      });
    }
    if (state?.kalpatrauDetailId) {
      KalpataruServices.getcurrentKalpatarul(
        state?.kalpatrauDetailId,
        ""
      ).then((res) => {
        setBookName(res?.result?.name)
      });
    }
    if (state?.magazineDetailId) {
      GeetGovindServices.getcurrentMagazine(
        state?.magazineDetailId,
        ""
      ).then((res) => {
        setBookName(res?.result?.name)
      });
    }
    if (state?.vivekvaniDetailId) {
      VivekService.VikekDetailService(
        state.vivekvaniDetailId,
        ""
      ).then((res: any) => {
        setBookName(res?.result?.name)
      });
    }
  }, [bookName]);

  useEffect(() => {
    let url = "";

    if (state?.bookDetailId) {
      url = `books/${state.bookDetailId}`;
    } else if (state?.kalyanDetailId) {
      url = `kalyans/${state.kalyanDetailId}`;
    } else if (state?.kalpatrauDetailId) {
      url = `kalyanskalpataru/${state.kalpatrauDetailId}`;
    } else if (state?.magazineDetailId) {
      url = `MonthlyMagazines/${state.magazineDetailId}`;
    } else if (state?.vivekvaniDetailId) {
      url = `vivekVanis/${state.vivekvaniDetailId}`;
    }

    if (url) {
      const parts = url.split("/");
      if (parts.length === 2) {
        const bookTitle = parts[0]; // "books", "kalyans", etc.
        const BookId = parts[1]; // ID extracted from URL
        const currentTime = new Date().toISOString(); // Current time

        // API Call
        VideoService.updateUserActivity(bookTitle, BookId, currentTime).then((res: any) => { })
      }
    }
  }, [state]);

  console.log("userIdentity", UserIdentity);

  return (
    <div>
      <div
        className="d-flex bd-highlight example-parent"
        id="titlebar"
        style={{ backgroundColor: "#ff8b33", color: "#ffffff" }}
      >
        <div className="p-2 bd-highlight col-example"></div>
        <div
          className="p-2 flex-grow-1 bd-highlight col-example"
          style={{
            marginTop: "5px",
            marginLeft: "25px",
          }}
        >
          <label id="BName" style={{ fontSize: "larger" }}>
            {bookName} : {finalName}  {lastName}
          </label>
        </div>

        <div className="p-2 bd-highlight col-example">
          <div style={{ flex: "100%", marginTop: "7px" }}>
            <div style={{ flex: "100%", display: "flex" }}>
              <div
                id="bookmark-list"
                style={{ border: "none", display: showBKdata?.length < 1 ? "none" : "block" }}
                onClick={() => setShowdata(prev => !prev)}
              ></div>
              <div
                id={`bkicon  ${finalName}`}
                className={showBKdata?.find((i: any) => i?.cfi === location) ? "bookmarkicon-fill" : "bookmarkicon"}
                onClick={() => {
                  !showBKdata?.find((i: any) => i?.cfi === location) ? SaveBookMark() : RemoveBookMark();
                }}
              ></div>
              <img
                alt=""
                style={{ width: "22px" }}
                src={min}
                onClick={() => {
                  changeSize(Math.max(80, size - 10));
                }}
              />
              <div
                style={{
                  paddingLeft: "5px",
                  paddingRight: "5px",
                  fontSize: "18px",
                }}
              >
                {size}%
              </div>
              <img
                alt="plus"
                style={{ width: "22px", marginRight: "13px" }}
                src={plus}
                onClick={() => changeSize(Math.min(150, size + 10))}
              />
              <img
                alt="reload"
                style={{ width: "19px" }}
                src={reload}
                onClick={() => {
                  setTheme("#ffffff");
                  setFontColor("#000000");
                  clickOnTheme(false);
                  setThemeColor("white");
                  setSize(100);
                }}
              />
              <div
                className="icon-theme"
                onClickCapture={() => {
                  clickOnTheme(true);
                }}
              >
                <div id="theme">
                  <div id="divTheme" className="col">
                    <div className="row" style={{ margin: 0 }}>
                      <a
                        id="btnThemeWhite"
                        className="theme-btn-white"
                        onClick={() => {
                          setThemeColor("white");
                          setTheme("#ffffff");
                          setFontColor("#000000");
                          clickOnTheme(false);
                        }}
                      ></a>
                    </div>
                    <div className="row" style={{ margin: 0 }}>
                      <a
                        id="btnThemeIvory"
                        className="theme-btn-ivory"
                        onClick={() => {
                          setThemeColor("ivory");
                          setTheme("#fffcda");
                          setFontColor("#000000");
                          clickOnTheme(false);
                        }}
                      />
                    </div>
                    <div className="row" style={{ margin: 0 }}>
                      <a
                        id="btnThemeGrey"
                        className="theme-btn-grey"
                        onClick={() => {
                          setThemeColor("grey");
                          setTheme("#464646");
                          setFontColor("#ffffff");
                          clickOnTheme(false);
                        }}
                      />
                    </div>
                    <div className="row" style={{ margin: 0 }}>
                      <a
                        id="btnThemeBlack"
                        className="theme-btn-black"
                        onClick={() => {
                          setThemeColor("black");
                          clickOnTheme(false);
                          setTheme("#000000");
                          setFontColor("#ffffff");
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <img
                alt="close"
                src={close}
                width="18px"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  saveLstPositionAndClose();
                  closebutton();
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div>
        {showdata === true && lengthofbkm === true ? (
          <div
            style={{
              width: "18%",
              height: "auto",
              position: "absolute",
              right: "5px",
              zIndex: 1,
              background: "antiquewhite",
            }}
          >
            <ul className="bklistul" style={{ listStyle: "none" }}>
              {showBKdata &&
                showBKdata?.map((data: any, index: number) => {
                  return (
                    <div
                      style={{ display: "flex", justifyContent: "space-between" }}
                      key={index}
                    >
                      <li
                        className="bklistitem"
                        key={data.id}
                        onClick={() => {
                          setLocation(data?.cfi);
                          setFinalName(data?.name);
                          setShowdata(false);
                        }}
                      >
                        {data?.name}
                      </li>
                      <label
                        onClick={() => {
                          handleDelete(data?.cfi)
                        }}
                        className="bookmark_del fa fa-trash"
                        style={{
                          marginRight: "40px",
                          color: "red",
                          border: "none",
                          background: "none",
                          fontSize: "24px",
                          cursor: "pointer",
                        }}
                      ></label>
                    </div>
                  )
                }
                )}
            </ul>
          </div>
        ) : (
          <div style={{ display: "none", position: "relative" }}></div>
        )}
      </div>

      <div
        style={{
          // margin: "50px 40% auto",
          // padding: "10px",
          right: "4%",
          top: "12%",
          textAlign: "center",
          zIndex: 1,
          position: "absolute",
        }}
      >
        {toast.show && <div
          className="modal-content"
          style={{
            backgroundColor: "#FF8B33",
            color: "#fff",
            fontSize: "22px",
            fontFamily: "ChanakyaUni",
            padding: "5px 8px",
            // margin: "0 10px",
          }}
        >{toast.message}</div>}
      </div>
      <div style={{ height: "93vh" }} className="myReader">
        <EpubReader
          // title="MERA NAAME CHELI H CHELUI SABSE AKELI H"
          location={location}
          locationChanged={locationChanged}
          // setFinalName={subitems}
          // heading={(h) => setLastName(h)}
          subHeading={(h) => setLastName(h)}
          //styles={ownStyles}
          //url='https://gerhardsletten.github.io/react-reader/files/alice.epub'
          url={url}
          epubInitOptions={{ requestHeaders: head }}
          tocChanged={(toc: any) => {
            if (!lastName) setLastName('')
            tocRef.current = toc;
          }}
          getRendition={(rendition) => {
            renditionRef.current = rendition;
            renditionRef.current.themes.fontSize(`${size}%`);
            rendition.themes.register("custom", {
              body: {
                padding: "20px",
                // background: colortheme,
                // background: colortheme,
                color:
                  CurrentTheme === "black" || "gray"
                    ? "#ffffff"
                    : "#000000",
                // link.style.color = (localStorage.getItem('CurrentTheme') == 'black' || localStorage.getItem('CurrentTheme') == 'grey') ? '#ffffff' : '#000000';
                fontfamily: "ChanakyaUni",
              },
            });
            rendition.themes.select("custom");
          }}
          epubOptions={{
            infinite: true,
            overflow: undefined,
            // manager: "continuous",
          }}
        />
      </div>
      <LogInModel
        opens={logIn}
        onCloses={closeModal}
        onLoginStateChange={handleLoginStateChange}
      />
    </div>
  );
};
export default EpubPage;
