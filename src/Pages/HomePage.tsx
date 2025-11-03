/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState, useRef, useCallback } from "react";
import HomeService from "../Services/Home";
import i18n, { _get_i18Lang } from "../i18n";
import { useTranslation } from "react-i18next";
import { useNavigate, NavLink, Link } from "react-router-dom";
import "../Styles/Home.css";
import Slider from "react-slick";
import AuthorsService from "../Services/Authors";
import bookicon from "../assets/img/book-icon.png";
import audioicon from "../assets/img/audio-icon.png";
import articleicon from "../assets/img/article-icon.png";
import DefaultBook from "../Images/defaultBook.png";
import { ContactPage } from "./ContactPage";
import RabbitLyrics from "rabbit-lyrics";
import "../Styles/slick.css";
import { ImageGroup, Image } from "react-fullscreen-image";
import WithoutLyrics from "../Images/audiolyrics.svg";
import WithLyrics from "../Images/audiowithoutlyrics.svg";
import DefaultArticle from "../Images/article.svg";
import imgdownload from "../assets/audioPlayer/img/gradient.svg";
import $ from "jquery";
import ArticlesService from "../Services/Articles";
import BooksService from "../Services/Books";
import AudiosService from "../Services/Audios";
import DivineQuotesService from "../Services/DivineQuotes";
import Spinner from "./Spinner";
import LyricsComponent from "../Components/LyricsComponent";
import geethindi from "../Images/Geet-Govind-Hindi-Cover.jpg";
import geetenglish from "../Images/Geet-Govind-English-Cover.jpg";
import kalyancover from "../Images/Kalyan-Cover.jpg";
import kalpatrucover from "../Images/Kalyana-Kalpataru-Cover.jpg";
import VivekvaniCover from "../Images/Vivek-vani-cover.jpg";
import { LogInModel } from "./LoginModel";
import AboutService from "../Services/OnePageServices";
import { useVideo } from "../Contexts/VideosContext";
import VideoDialog from "./VideoDialog";
import VideoService from "../Services/VideoPlayer";
import Login from "../Services/Login";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { userId } from "../Contexts/LocaleContext";
import krishnaImg from "../assets/img/gita-seva-trust.png";
import Loader from "./Loader";

interface IArticleProps {
  [x: string]: any;
  slug: string;
  name: string;
  articleContent: string;
  id: string;
  author: string;
}

const HomePage = () => {

  enum Product {
    Book = 1,
    Audio = 2,
    Pravachan = 4,
    Article = 3,
    Kalyan = 5,
    KalyanKalpataru = 6,
    MonthlyMagazine = 7,
    VivekVani = 8,
    Video = 9,
    DailySatsang = 10
  }

  const text = require("../assets/defaultAudLyrics.txt");
  const [Articletcontent, setarticleContent] = useState<IArticleProps[] | any>(
    []
  );
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [banners, setbanners] = useState<Array<any> | undefined>(undefined);
  const [specialBooks, setspecialBooks] = useState<Array<any> | undefined>(
    undefined
  );
  const [quotes, setquotes] = useState<Array<any> | undefined>(undefined);

  const [specialAudios, setspecialAudios] = useState<Array<any> | undefined>(
    undefined
  );
  const [specialPravachans, setspecialPravachans] = useState<
    Array<any> | undefined
  >(undefined);
  const [allauthordata, setallauthordata] = useState<any[]>([]);
  const [specialArticles, setspecialArticles] = useState<
    Array<any> | undefined
  >(undefined);

  const [refresh, setRefresh] = useState(false);

  const [defaultlyrics, setDefaultAudLyrics] = useState("");

  const [playing, setPlaying] = useState(false);
  const refAudio = useRef<HTMLAudioElement>(null);
  const refLrc = useRef<any>(null);
  const [hoverId, setHoverId] = useState<number | string>();

  const [fetchArticle, setFetchArticle] = useState(false);
  const [articlesBox, setArticlesBox] = useState<any[] | undefined>(undefined);

  const [isLoading, setLoading] = useState(false);
  const [booklength, setBookLength] = useState("");
  const [audiosLength, setAudiosLength] = useState("");
  const [pravachanLength, setPravachanLength] = useState<any>("");
  const [articleLength, setArticleLength] = useState("");
  const [divineQuoteLength, setDivineLength] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [anmollekh, setAnmollekh] = useState<any>();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [windowWidth, setWindowWidth] = useState(0);
  const [hideModal, setHideModal] = useState<boolean>(false);
  const [isLogin, setIsLogin] = useState<boolean>(false);
  const [tarId, setTarId] = useState("");
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error" | "info" | "warning">("success");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { open, setOpen, videoId, videoObjId, videoHash, isPiP, setIsPiP, setVideoId, setVideoHash, setVideoObjId, setIsLiked, setLikedMsg, setYoutubetitle } = useVideo();
  const infinite = banners ? React.Children.count(banners?.length) > 0 : false;
  const [magzines, setMagzines] = useState<any>("")
  const settings = {
    infinite,
    dots: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    dotsClass: "button__bar",
  };

  function createMarkuparticle(index: number) {
    return {
      __html: fetchArticle
        ? Articletcontent[index]?.articleContent?.length > 90
          ? Articletcontent[index]?.articleContent?.slice(0, 150) + ".."
          : // ? Articletcontent[index]?.articleContent?.slice(233, 400) + ".."
          Articletcontent[index]?.articleContent
        : null,
    };
  }
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
  }, []);

  const openCarousel = (index: number) => {
    setCurrentImageIndex(index);
    setIsCarouselOpen(true);
  };

  const closeCarousel = () => {
    setIsCarouselOpen(false);
  };

  const goToPreviousImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? quotes!.length - 1 : prevIndex - 1
    );
  }, [quotes]);

  const goToNextImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === quotes!.length - 1 ? 0 : prevIndex + 1
    );
  }, [quotes]);

  const showSnackbar = (message: string, severity: "success" | "error" | "info" | "warning") => {
    setSnackbarOpen(false);

    setTimeout(() => {
      setSnackbarMessage(message);
      setSnackbarSeverity(severity);
      setSnackbarOpen(true);
    }, 50);
  };

  const handleDownload = async (url: any) => {
    const originalImageUrl = url;
    const publicCORSProxyUrl = "https://api.allorigins.win/raw?url=";
    const proxiedImageUrl = publicCORSProxyUrl + encodeURIComponent(originalImageUrl);
    try {
      const imageResponse = await fetch(proxiedImageUrl, { mode: 'cors' });
      console.log('Content-Type:', imageResponse.headers.get('Content-Type'));

      if (!imageResponse.ok) {
        if (imageResponse.status === 304) {
          showSnackbar("Image is already cached and up-to-date. No new download occurred.", "info");
          return;
        }

        showSnackbar("Downloading failed. Status: " + imageResponse.status, "error");
        return;
      }

      const blob = await imageResponse.blob();
      const downloadLink = document.createElement('a');
      downloadLink.href = URL.createObjectURL(blob);
      downloadLink.download = "divine_quote.jpg";

      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(downloadLink.href);

      showSnackbar("Image downloaded successfully!", "success");

    } catch (err) {
      showSnackbar("Downloading failed: " + (err instanceof Error ? err.message : "An unknown error occurred."), "error");
      console.error("Download error:", err);
    }
  }

  function showBannerTarget(
    bannerFor: number,
    targetId: string,
    slug: string,
    name: string
  ) {     
    switch (bannerFor) {
      case 0:
        navigate("/fullimage");
        break;
      case 1:
        navigate("/books");
        break;
      case 2:
        navigate("/books/" + slug, {
          state: {
            bookId: targetId,
            bookSlug: slug,
            bookName: name,
          },
        });
        break;
      case 3:
        navigate("/books/category/" + slug, {
          state: {
            catId: targetId,
            catSlug: slug,
            catName: name,
          },
        });
        break;
      case 4:
        navigate("/audios");
        break;
      case 5:
        localStorage.setItem("type", "audios")
        navigate("/audios/" + "ho-kya-puchho-hal-hamara", {
          state: {
            audioId: targetId,
            audioslug: "ho-kya-puchho-hal-hamara"
          }
        });
        break;
      case 6:
        navigate("/audios/category/" + targetId);
        break;
      case 7:
        navigate("/articles");
        break;
      case 8:
        navigate("/articles/" + targetId);
        break;
      case 9:
        navigate("/articles/category/" + targetId);
        break;
      case 10:
        navigate("/message");
        break;
      case 11:
        navigate("/messageDetail/" + targetId);
        break;
      case 12:
        navigate("/author/" + slug, {
          state: {
            authorId: targetId,
            authorSlug: slug,
          },
        });
        break;
      case 13:
        navigate("/books/author/" + slug, {
          state: {
            authorId: targetId,
            authorSlug: slug,
            authorName: name,
          },
        });
        break;
      case 14:
        navigate("/audios/author/" + targetId);
        break;
      case 15:
        navigate("/articles/author/" + targetId);
        break;
      case 16:
        navigate("/books/special");
        break;
      case 17:
        navigate("/audios/special");
        break;
      case 18:
        navigate("/articles/special");
        break;
      case 19:
        navigate("/pravachans");
        break;
      case 20:
        navigate("/pravachans/" + targetId);
        break;
      case 21:
        navigate("/pravachans/category/" + targetId);
        break;
      case 22:
        navigate("/pravachans/author/" + targetId, {
          state: {
            authorId: targetId,
            authorName: name,
          },
        });
        break;
      case 23:
        navigate("/pravachans/special");
        break;
      case 24:
        navigate("/books/language/" + targetId, {
          state: {
            langId: targetId,
          },
        });
        break;
      case 25:
        navigate("/audios/language/" + targetId);
        break;
      case 26:
        navigate("/articles/language/" + targetId);
        break;
      case 27:
        navigate("/pravachans/language/" + targetId);
        break;
      case 44:
        navigate("/monthlymagazines/language/" + targetId);
        break;
      case 45:
        navigate("/geetgovind");
        break;
      case 46:
        navigate("/geetgovind/" + slug);
        break;
      case 47:
        navigate("/geetgovind/category/" + targetId);
        break;
      case 48:
        navigate("/geetgovind");
        break;
      case 49:
        navigate("/vivekvani/:cat/:langid" + slug, {
          state: {
            bookId: targetId,
            bookSlug: slug,
            bookName: name,
          },
        });
        break;
      case 50:
        navigate("/vivekvani/special" + slug, {
          state: {
            bookId: targetId,
            bookSlug: slug,
            bookName: name,
          },
        });
        break;
      case 51:
        navigate("/vivekvani/author/:id" + slug, {
          state: {
            bookId: targetId,
            bookSlug: slug,
            bookName: name,
          },
        });
        break;
      case 52:
        navigate("/vivekvani");
        break;
      case 55:
        navigate("/DailySatsang");
        break;
      case 56:
        localStorage.setItem("type", "DailySatsang")
        navigate("/DailySatsang/" + slug, {
          state: {
            audioId: targetId,
            audioslug: slug
          }
        });
        break;
      case 59:
        navigate("/videos");
        break;
      case 60:
        VideoService.getSpecificVideo(targetId, userId).then((res) => {
          if (res?.status) {
            if (localStorage.getItem("Token")) {
              setYoutubetitle(res?.result?.name);
              setVideoObjId(res?.result?.id)
              setVideoId(res?.result?.videoHash)
              setOpen(true)
              setIsPiP(false)
              setHideModal(true);
              setIsLiked(res?.result?.isFavourite);
            }
            else {
              setIsLogin(true)
            }

          }
        })
        break;
      case 61:
        navigate(`/videos`, {
          state: {
            categoryId: targetId,
          },
        });
        break;
      case 62:
        navigate(`/videos`, {
          state: {
            authorId: targetId,
          },
        });
        break;
      case 63:
        window.open(
          "https://whatsapp.com/channel/0029VaG8EhS9Bb5trESdPZ05",
          "_blank"
        )
        break;

      default:
        break;
    }
  }

  function activetab(PId: string) {
    $("#nav-tab > button").removeClass("active");
    $("#" + PId + "-tab").addClass("active");
    $("#nav-tabContent > div").removeClass("show active");
    $("#" + PId).addClass("show active");
  }

  function magzineNavigate(
    productId: number,
    magazineLangauge: string,
    slug: string,
    name: string
  ) {
    switch (productId) {
      case 1:
        // navigate(``);
        break;
      case 2:
        // navigate(``);
        break;
      case 3:
        // navigate(``);
        break;
      case 4:
        // navigate(``);
        break;
      case 5:
        navigate(`/kalyan`);
        break;
      case 6:
        navigate(`/kalyanakalpataru`);
        break;
      case 7:
        navigate(`/geetgovind`, {
          state: {
            language: magazineLangauge
          },
        });
        break;
      case 8:
        navigate(`/vivekvani`);
        break;
      case 9:
        // navigate(``);
        break;
      case 10:
        // navigate(``);
        break;
    }
  }

  useEffect(() => {
    setLoading(true); // 👈 start loader
    HomeService.getHomeData(_get_i18Lang(), "").then((res) => {
      if (res?.status) {
        setAnmollekh(res?.result?.anmolLekh);
        setbanners(res.result?.banners);
        setspecialBooks(res.result?.specialBooks);
        setspecialAudios(res.result?.specialAudios);
        setspecialPravachans(res.result?.specialPravachans);
        setspecialArticles(res.result?.specialArticles);
      }
    })
      .finally(() => {
        setLoading(false); // 👈 stop loader
      })
  }, [refresh, i18n.language]);

  useEffect(() => {
    HomeService.getmagzine(0, 10).then((res) => {
      if (res.status) {
        setMagzines(res?.result?.items)
      }
    })
  }, [])

  useEffect(() => {
    setLoading(true);
    BooksService.getBooks(
      0,
      1,
      false,
      "",
      "",
      "",
      "", //sort
      "",
      window.location.pathname === "/books/special" ? true : false
    ).then((res: any) => {
      if (res.status) {
        setBookLength(res?.result?.totalRecords);
      }
    });
  }, [refresh, i18n.language]);

  useEffect(() => {
    setLoading(true);
    AudiosService.getAudios(
      0,
      1,
      false,
      "",
      "",
      "",
      "",
      "",
      false,
      "audios",
      0,
      "",
      "",
      ""
    ).then((res: any) => {
      if (res.status) setAudiosLength(res?.result?.totalRecords);
    });
  }, [refresh, i18n.language]);

  useEffect(() => {
    setRefresh(false);
    AudiosService.getAudios(
      0,
      1,
      false,
      "",
      "",
      "",
      "",
      "",
      false,
      "pravachans",
      0,
      "",
      "",
      ""
    ).then((res: any) => {
      if (res.status) setPravachanLength(res?.result?.totalRecords);
    });
  }, [refresh, i18n.language]);

  useEffect(() => {
    setRefresh(false);
    ArticlesService.getArticles(
      0,
      1,
      false,
      "",
      "",
      "",
      "",
      "",
      window.location.pathname === "/articles/special" ? true : false
    ).then((res) => {
      if (res.status) setArticleLength(res?.result?.totalRecords);
    });
  }, [refresh, i18n.language]);

  useEffect(() => {
    setRefresh(false);
    DivineQuotesService.getDivineQuotes(0, 20).then((res: any) => {
      if (res?.status) {
        setquotes(res?.result?.items);
        setDivineLength(res?.result?.totalRecords);
      }
    });
  }, [refresh]);

  useEffect(() => {
    setRefresh(false);
    AuthorsService.getAuthorData("", 3).then((res) => {
      if (res.status) {
        setallauthordata(res?.result);
      }
    });
  }, [refresh, i18n.language]);

  useEffect(() => {
    fetch(text)
      .then((response) => response?.text())
      .then((textContent) => {
        var lyrics = textContent.replace(/\[[^\]]+\]/g, "").trim();
        setDefaultAudLyrics(lyrics);
      });
  }, [defaultlyrics]);

  useEffect(() => {
    if (refLrc.current) {
      new RabbitLyrics(refLrc.current, refAudio.current as any);
    }
  }, []);

  const [saveActivtab, setSaveActivetab] = useState("");
  const appStoreUrl = "https://apps.apple.com/us/app/your-app-id"; // Replace with your actual App Store URL
  const playStoreUrl =
    "https://play.google.com/store/apps/details?id=com.your.app.package"; // Replace with your actual Play Store URL
  const appName = "My Awesome App";

  useEffect(() => {
    const handleRedirect = () => {
      if (typeof window === "undefined") return;

      const userAgent = navigator.userAgent.toLowerCase();

      if (/iphone|ipad|ipod/.test(userAgent)) {
        window.location.href = appStoreUrl;
      } else if (/android/.test(userAgent)) {
        window.location.href = playStoreUrl;
      }
    };
  }, [appStoreUrl, playStoreUrl]);
  useEffect(() => {
    const storedItem = localStorage.getItem("currentActivetab");
    if (storedItem) {
      if (storedItem === "e-books") {
        activetab("e-books");
      } else if (storedItem === "audios") {
        activetab("audios");
      } else if (storedItem === "pravachans") {
        activetab("pravachans");
      } else if (storedItem === "articles") {
        activetab("articles");
      } else if (storedItem === "divine-quotes") {
        activetab("divine-quotes");
      } else if (storedItem === "magazine") {
        activetab("magazine");
      }
    }
  }, [activetab]);

  useEffect(() => {
    if (localStorage.getItem("currentActivetab") === null || undefined) {
      localStorage.setItem("currentActivetab", "e-books");
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem("Token") === null || undefined) {
      setRefresh(true);
    }
    setRefresh(false);
  }, [localStorage.getItem("Token"), localStorage.getItem("UserId")]);

  function createMarkup() {
    const words = about?.__html?.split(/\s+/); // Split by whitespace to count words
    const isLong = words?.length > 44;

    return {
      __html: isLong
        ? words?.slice(0, 44).join(" ") + "..."
        : about?.__html || "",
    };
  }
  const [about, setAbout] = React.useState({
    __html: "",
  });
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isCarouselOpen || !quotes || quotes.length === 0) {
        return;
      }

      if (event.key === "ArrowLeft") {
        goToPreviousImage();
      } else if (event.key === "ArrowRight") {
        goToNextImage();
      } else if (event.key === "Escape") {
        closeCarousel();
      }
    };
    if (isCarouselOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCarouselOpen, quotes, goToPreviousImage, goToNextImage]);
  useEffect(() => {
    AboutService.getAboutData(_get_i18Lang()).then((result: any) => {
      if (result) {
        setAbout({ __html: result.result.aboutGSTContent });
      }
    });
  }, [i18n.language]);

  const openUrl = () => {
    const url = "https://gitaseva.org/app";
    window.open(url, "_blank"); // Opens in a new tab
  };

  const handleLoginStateChange = (newState: any) => { };

  const [itemsToShow, setItemsToShow] = useState(5); // default

  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 1200) {
        setItemsToShow(4); // small screen
      } else {
        setItemsToShow(5); // big screen
      }
    };

    updateItems(); // run once on mount
    window.addEventListener("resize", updateItems);

    return () => window.removeEventListener("resize", updateItems);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader loading={isLoading} /> // 👈 show loader while fetching
      ) : (
        <div className="hideOnMobile">
          <div
            className="breadcrumbs-head newcontainer"
            style={{
              display: "none",
              width: "100%",
              marginTop: "-175px",
              background: "none",
              backgroundColor: "#ffedbc",
              height: "240px",
              borderBottom: "2px solid #fff",
            }}
          >
            <div
              className="containers"
              style={{
                fontSize: "36px",
                fontWeight: 700,
                color: "rgb(209, 21, 1)",
                // marginLeft: "15%",
                top: "155px",
              }}
            >
              <div
                style={{
                  fontSize: "19px",
                  fontWeight: 600,
                  color: "#2d2a29",
                  marginTop: "-8px",
                }}
              >
                <span style={{ marginRight: "8px", color: "#2d2a29" }}>
                  {t("Home_tr")}
                </span>
              </div>
            </div>
          </div>

          {windowWidth <= 768 ? (
            <div className="gst-homebg-image" style={{ height: "60px" }}></div>
          ) : (
            <div className="section1 ">
              <div className="gst-homebg-image">
                <div>
                  <div className="containers">
                    <div className="row" style={{ padding: "75px 0 0 0" }}>
                      <div

                        id="homeslider"
                        className="main-slider col-xl-8 col-lg-9"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          // maxWidth: isMobile ? "55%" : "",
                        }}
                      >
                        <div
                          className="bannerwidth"
                          style={{ width: isMobile ? "80%" : "100%" }}
                        >
                          <Slider  {...settings}>
                            {banners && banners.length > 0
                              ? banners.map((banner: any) => (
                                <div
                                  key={banner.id}
                                  style={{
                                    height: "332px",
                                    border: "1px solid #f3e2e2",
                                    padding: "15px",
                                    borderRadius: "6px",
                                  }}
                                  onClick={() => {
                                    // handleClick();
                                    showBannerTarget(
                                      banner.bannerFor,
                                      banner.targetId,
                                      banner.slug,
                                      banner.name
                                    );
                                  }}
                                >
                                  <div>
                                    <a>
                                      <img
                                        className="imgcenter bannerimg"
                                        src={
                                          banner == null
                                            ? banner
                                            : banner.bannerPath
                                        }
                                        onError={(e) => {
                                          e.currentTarget.src = banner;
                                        }}
                                        alt={banner.name}
                                        title={banner.name}
                                      />
                                    </a>
                                  </div>
                                </div>
                              ))
                              : ""}
                          </Slider>

                          <LyricsComponent />
                        </div>
                      </div>
                      <div
                        className="col-xl-4 col-lg-3"
                        style={{ float: "right", marginTop: "-6%" }}
                      >
                        <div className="homepagebg"></div>
                        <h2 className="messageheader">{t("Article_tr")}</h2>
                        <div className="messagebox">
                          <div>
                            {anmollekh?.map((article: any, index: number) => {
                              // {articlesBox?.map((article: any, index: number) => {
                              return (
                                <div key={article.id}>
                                  <div className="messagetitle">
                                    <div className="p-list">
                                      <div
                                        className="p-head-line"
                                        style={{
                                          cursor: "pointer",
                                          marginTop: "15px",
                                        }}
                                      >
                                        <h2
                                          style={{
                                            fontSize: "22px",
                                            color: "#d11501",
                                            fontStyle: "normal",
                                            fontWeight: 700
                                          }}
                                          onClick={() => {
                                            navigate(`/articles/` + article.slug, {
                                              state: {
                                                articleId: article.id,
                                                articleSlug: article?.slug,
                                              },
                                            });
                                          }}
                                        >
                                          {localStorage.getItem("lan") === "hindi" ? article.name :
                                            article.name != null &&
                                              article.name.length > 28
                                              ? article.name.slice(0, 28) + "..."
                                              : article.name
                                          }
                                        </h2>
                                      </div>
                                      <p
                                        style={{
                                          margin: "0 0 6px 0",
                                          borderBottom: "none",
                                          paddingBottom: "0px",
                                          color: "#3f220d"
                                        }}
                                        className="htmlContent"
                                        dangerouslySetInnerHTML={{
                                          __html: article?.articleContent,
                                        }}
                                      // dangerouslySetInnerHTML={createMarkuparticle(index)}
                                      ></p>
                                    </div>
                                  </div>
                                  <div
                                    style={{
                                      borderBottom: "1px solid #e4d1a9",
                                    }}
                                  >
                                    <p style={{ textAlign: "right" }}>
                                      <a
                                        style={{
                                          cursor: "pointer",
                                          color: " #9c4439",
                                          margin: 0,
                                          borderBottom: "none",
                                          fontSize: "18px",
                                        }}
                                        onClick={() => {
                                          navigate(`/articles/` + article.slug, {
                                            state: {
                                              articleId: article.id,
                                              articleSlug: article?.slug,
                                            },
                                          });
                                        }}
                                      >
                                        {t("Read_More_tr")}
                                      </a>
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                            <div className="p-subbutton">
                              <div
                                className="btnSubmit"
                                onClick={() => {
                                  navigate(`/articles`);
                                }}
                              >
                                {t("SeeAll_tr")}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="messagebottom"></div>
                      </div>
                    </div>

                    {/* महापुरुष परिचय */}

                    <div style={{ margin: "3% 0" }}>
                      <div
                        style={{ backgroundColor: "#fff0d0", paddingTop: "30px" }}
                      >
                        <h2 className="specialtitle">
                          {t("Legends_Introduction_tr")}
                        </h2>
                        <div
                          className="row"
                          style={{ marginRight: "10px", marginLeft: "10px" }}
                        >
                          {allauthordata && allauthordata.length > 0
                            ? allauthordata.map((author: any) => (
                              <div key={author?.name} className="col-4 introbox">
                                <h2
                                  onClick={() => {
                                    navigate(`/author/` + author?.slug, {
                                      state: {
                                        authorId: author.id,
                                        authorName: author.name,
                                        authorSlug: author.slug
                                      },
                                    });
                                  }}
                                >
                                  {author?.name}
                                </h2>
                                <div
                                  className="pravachan-audio-list"
                                  style={{
                                    backgroundColor: "#fff",
                                    cursor: "pointer",
                                  }}
                                  onClick={() => {
                                    navigate(`/books/author/` + author?.slug, {
                                      state: {
                                        authorId: author.id,
                                        authorName: author?.name,
                                        authorSlug: author?.slug,
                                      },
                                    });
                                  }}
                                >
                                  <img alt="bookicon" src={bookicon} />
                                  <p className="">{t("E_books_tr")}</p>
                                </div>
                                <div
                                  className="pravachan-audio-list"
                                  style={{
                                    backgroundColor: "#ffcd44",
                                  }}
                                  onClick={() => {
                                    localStorage.setItem("type", "audios");
                                    navigate(`/audios/author/` + author?.slug, {
                                      state: {
                                        authorId: author.id,
                                        authorName: author?.name,
                                        authorSlug: author?.slug,
                                        type: "audios",
                                      },
                                    });
                                  }}
                                >
                                  <img alt="audioicon" src={audioicon} />
                                  <p>{t("Audios_tr")}</p>
                                </div>
                                <div
                                  className="pravachan-audio-list"
                                  style={{
                                    backgroundColor: "#ffcd44",
                                  }}
                                  onClick={() => {
                                    localStorage.setItem("type", "pravachans");
                                    navigate(
                                      `/pravachans/author/` + author?.slug,
                                      {
                                        state: {
                                          authorId: author.id,
                                          authorName: author?.name,
                                          authorSlug: author?.slug,
                                          orderNo: author?.orderNo
                                        },
                                      }
                                    );
                                  }}
                                >
                                  <img alt="pravachanicon" src={audioicon} />
                                  <p>{t("Pravachan_tr")}</p>
                                </div>
                                <div
                                  className="pravachan-audio-list"
                                  style={{
                                    backgroundColor: "#fff",
                                  }}
                                  onClick={() => {
                                    navigate(`/articles/author/` + author.slug, {
                                      state: {
                                        authorId: author.id,
                                        authorName: author?.name,
                                        authorSlug: author?.slug,
                                      },
                                    });
                                  }}
                                >
                                  <img alt="articleicon" src={articleicon} />
                                  <p>{t("Article_tr")}</p>
                                </div>
                              </div>
                            ))
                            : ""}
                        </div>
                        <div
                          style={{
                            borderBottom: "4px solid rgb(209, 21, 1)",
                            margin: "-4px 0 0 18px",
                            width: "97%",
                            paddingTop: "55px",
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <section className="service-tabs clearfix">
                <div className="container">
                  <div className="homeNav">
                    <nav>
                      <div
                        className="nav nav-tabs"
                        id="nav-tab"
                        role="tablist"
                        style={{ display: "flex", justifyContent: "space-around" }}
                      >
                        <button
                          className="nav-link"
                          id="e-books-tab"
                          data-bs-toggle="tab"
                          data-bs-target="#e-books"
                          type="button"
                          role="tab"
                          aria-controls="e-books"
                          aria-selected="true"
                          onClick={() => {
                            setSaveActivetab("e-books");
                            localStorage.setItem("currentActivetab", "e-books");
                            // activetab("e-books");
                          }}
                        >
                          {t("E_books_tr")}
                        </button>
                        <button
                          className="nav-link"
                          id="magazine-tab"
                          data-bs-toggle="tab"
                          data-bs-target="#magazine"
                          type="button"
                          role="tab"
                          aria-controls="magazine"
                          aria-selected="false"
                          onClick={() => {
                            setSaveActivetab("magazine");
                            localStorage.setItem("currentActivetab", "magazine");
                            // activetab("magazine");
                          }}
                        >
                          {t("magazine_tr")}
                        </button>
                        <button
                          className="nav-link"
                          id="audios-tab"
                          data-bs-toggle="tab"
                          data-bs-target="#audios"
                          type="button"
                          role="tab"
                          aria-controls="audios"
                          aria-selected="false"
                          onClick={() => {
                            setSaveActivetab("audios");
                            localStorage.setItem("currentActivetab", "audios");
                            localStorage.setItem("type", "audios");
                            // activetab("audios");
                          }}
                        >
                          {t("Audios_tr")}
                        </button>
                        <button
                          className="nav-link"
                          id="pravachans-tab"
                          data-bs-toggle="tab"
                          data-bs-target="#pravachans"
                          type="button"
                          role="tab"
                          aria-controls="pravachans"
                          aria-selected="false"
                          onClick={() => {
                            setSaveActivetab("pravachans");
                            localStorage.setItem("currentActivetab", "pravachans");
                            localStorage.setItem("type", "pravachans");
                            // activetab("pravachans");
                          }}
                        >
                          {t("Pravachan_tr")}
                        </button>
                        <button
                          className="nav-link"
                          id="articles-tab"
                          data-bs-toggle="tab"
                          data-bs-target="#articles"
                          type="button"
                          role="tab"
                          aria-controls="articles"
                          aria-selected="false"
                          onClick={() => {
                            setSaveActivetab("articles");
                            localStorage.setItem("currentActivetab", "articles");
                            // activetab("articles");
                          }}
                        >
                          {t("Article_tr")}
                        </button>
                        <button
                          className="nav-link"
                          id="divine-quotes-tab"
                          data-bs-toggle="tab"
                          data-bs-target="#divine-quotes"
                          type="button"
                          role="tab"
                          aria-controls="divine-quotes"
                          aria-selected="false"
                          onClick={() => {
                            setSaveActivetab("divine-quotes");
                            localStorage.setItem(
                              "currentActivetab",
                              "divine-quotes"
                            );
                            // activetab("divine-quotes");
                          }}
                        >
                          {t("Amrit_Vachan_tr")}
                        </button>
                      </div>
                    </nav>
                    <div className="tab-content" id="nav-tabContent">
                      <div
                        className="tab-pane fade show active"
                        id="e-books"
                        role="tabpanel"
                        style={{ overflow: "hidden" }}
                        aria-labelledby="e-books-tab"
                      >
                        <div className="tab-row">
                          <div className="tabscroll">
                            {specialBooks?.map((specialbook) => {
                              return (
                                <div className="tab-col" key={specialbook.id}>
                                  <div
                                    className="tab-data-audios"
                                    style={{ cursor: "pointer" }}
                                  >
                                    <a
                                      onClick={() => {
                                        navigate(`/books/` + specialbook.slug, {
                                          state: {
                                            bookId: specialbook.id,
                                            bookName: specialbook.name,
                                            bookSlug: specialbook?.slug,
                                            // pathname: window.location?.pathname,
                                          },
                                        });
                                      }}
                                    >
                                      <img
                                        style={{
                                          borderRadius: "5px",
                                        }}
                                        className="img-fluid"
                                        src={
                                          specialbook.bookThumbPath || DefaultBook
                                        }
                                        onError={(e) => {
                                          e.currentTarget.src = DefaultBook;
                                        }}
                                        alt="E-books"
                                        title={specialbook.name}
                                        width="150"
                                        height="212"
                                      />
                                      <p
                                        className="mb-0 mt-3"
                                        style={{ cursor: "pointer" }}
                                      >
                                        {specialbook.name != null &&
                                          specialbook.name.length > 30
                                          ? specialbook.name.slice(0, 15) + "..."
                                          : specialbook.name}
                                        {/* {specialbook.name} */}
                                      </p>
                                    </a>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                        <div
                          className="lengthdetails">
                          <Link
                            // to={`/books/special`}
                            to={`/books`}
                            className="view-service-btn"
                            style={{
                              color: "#3D2B31",
                              backgroundColor: "#ff4e2a",
                              borderRadius: "5px",
                              // color: "#fff",
                              cursor: "pointer",
                              fontFamily: "ChanakyaUni",
                              fontSize: "22px",
                              // padding: "5px 12px",
                              padding: "5px",
                              display: "flex",
                              justifyContent: "center",
                              marginBottom: "35px",
                            }}
                          >
                            {t("view_all_tr")}
                            <p style={{ margin: " 0px 8px" }}>
                              {booklength}
                            </p>
                            {t("E_books_view_tr")}
                          </Link>
                        </div>
                      </div>

                      <div
                        className="tab-pane fade"
                        id="audios"
                        style={{ overflow: "hidden" }}
                        role="tabpanel"
                        aria-labelledby="audios-tab"
                      >
                        <div className="tab-row">
                          <div className="tabscroll">
                            {specialAudios &&
                              specialAudios.length > 0 &&
                              specialAudios?.map((specialaudio, index: number) => {
                                return (
                                  <div className="tab-col" key={specialaudio.id}>
                                    <div
                                      className="tab-data-audios"
                                      style={{ cursor: "pointer" }}
                                    >
                                      <a
                                        onClick={() => {
                                          localStorage.setItem("type", "audios");
                                          //navigate(`/audios/${audio.id}`);
                                          navigate(`/audios/${specialaudio.slug}`, {
                                            state: {
                                              audioId: specialaudio.id,
                                              audioslug: specialaudio.slug,
                                              sorting: "0",
                                              index: index,
                                            },
                                          });
                                        }}
                                      >
                                        <img
                                          src={
                                            specialaudio.lyricsHash != null
                                              ? WithLyrics
                                              : WithoutLyrics
                                          }
                                          onError={(e) => {
                                            e.currentTarget.src = WithoutLyrics;
                                          }}
                                          style={{ cursor: "pointer" }}
                                          alt="E-books"
                                          title={specialaudio.name}
                                          onClick={() => {
                                            navigate(
                                              `/audios/${specialaudio.slug}`,
                                              {
                                                state: {
                                                  audioId: specialaudio.id,
                                                  audioslug: specialaudio.slug,
                                                  sorting: "0",
                                                  index: index,
                                                },
                                              }
                                            );
                                          }}
                                          className="img-fluid"
                                        />
                                        <p
                                          className="mb-0 mt-3 text-break"
                                          style={{ cursor: "pointer" }}
                                        >
                                          {specialaudio.name != null &&
                                            specialaudio.name.length > 25
                                            ? specialaudio.name.slice(0, 20) + "..."
                                            : specialaudio.name}
                                          {/* {specialaudio.name} */}
                                        </p>
                                      </a>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        </div>

                        <div
                          className="text-center lengthdetails">
                          <Link
                            // to={`/audios/special`}
                            to={`/audios`}
                            className="view-service-btn"
                            style={{
                              color: "#3D2B31",
                              backgroundColor: "#ff4e2a",
                              borderRadius: "5px",
                              // color: "#fff",
                              cursor: "pointer",
                              fontFamily: "ChanakyaUni",
                              fontSize: "22px",
                              // padding: "5px 12px",
                              padding: "5px",
                              display: "flex",
                              justifyContent: "center",
                              marginBottom: "35px",
                            }}
                          >
                            {t("view_all_tr")}
                            <p style={{ margin: " 0px 8px" }}>{audiosLength}</p>
                            {t("audios_view_tr")}
                          </Link>
                        </div>
                      </div>

                      <div
                        className="tab-pane fade"
                        id="pravachans"
                        style={{ overflow: "hidden" }}
                        role="tabpanel"
                        aria-labelledby="pravachans-tab"
                      >
                        <div className="tab-row ">
                          <div className="tabscroll">
                            {specialPravachans?.map(
                              (specialpravachan, index: number) => {
                                return (
                                  <div
                                    className="tab-col"
                                    key={specialpravachan.id}
                                  >
                                    <div
                                      className="tab-data-audios"
                                      style={{ cursor: "pointer" }}
                                    >
                                      <a
                                        onClick={() => {
                                          localStorage.setItem(
                                            "type",
                                            "pravachans"
                                          );
                                          //navigate(`/audios/${audio.id}`);
                                          navigate(
                                            `/audios/${specialpravachan.slug}`,
                                            {
                                              state: {
                                                audioId: specialpravachan.id,
                                                audioslug: specialpravachan.slug,
                                                sorting: "0",
                                                index: index,
                                              },
                                            }
                                          );
                                        }}
                                      >
                                        <img
                                          className="img-fluid"
                                          src={
                                            specialpravachan.lyricsHash != null
                                              ? WithLyrics
                                              : WithoutLyrics
                                          }
                                          onError={(e) => {
                                            e.currentTarget.src = WithoutLyrics;
                                          }}
                                          alt="E-books"
                                          title={specialpravachan.name}
                                          onClick={() => {
                                            //navigate(`/audios/${audio.id}`);
                                            navigate(
                                              `/pravachans/${specialpravachan.slug}`,
                                              {
                                                state: {
                                                  pravachanId: specialpravachan.id,
                                                  pravachanslug:
                                                    specialpravachan.slug,
                                                  sorting: "0",
                                                  index: index,
                                                },
                                              }
                                            );
                                          }}
                                        />
                                        <p
                                          className="mb-0 mt-3"
                                          style={{ cursor: "pointer" }}
                                        >
                                          {specialpravachan.name != null &&
                                            specialpravachan.name.length > 30
                                            ? specialpravachan.name.slice(0, 15) +
                                            "..."
                                            : specialpravachan.name}
                                          {/* {specialpravachan.name} */}
                                        </p>
                                      </a>
                                    </div>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        </div>

                        <div
                          className="text-center lengthdetails">
                          <Link
                            to={`/pravachans`}
                            // to={`/pravachans/special`}
                            className="view-service-btn"
                            style={{
                              color: "#3D2B31",
                              backgroundColor: "#ff4e2a",
                              borderRadius: "5px",
                              // color: "#fff",
                              // cursor: pravachanLength ? "no-drop" : "pointer",
                              fontFamily: "ChanakyaUni",
                              fontSize: "22px",
                              // padding: "5px 12px",
                              padding: "5px",
                              display: "flex",
                              justifyContent: "center",
                              marginBottom: "35px",
                            }}
                          >
                            {t("view_all_tr")}
                            <p style={{ margin: "0px 8px" }}>{pravachanLength}</p>
                            {t("Pravachan_view_tr")}
                          </Link>
                        </div>
                      </div>

                      <div
                        className="tab-pane fade"
                        id="articles"
                        style={{ overflow: "hidden" }}
                        role="tabpanel"
                        aria-labelledby="articles-tab"
                      >
                        <div
                          className="tab-row"
                          style={{ display: "flex", padding: "20px 0 35px 0" }}
                        >
                          {/* <div className="tabscroll"> */}
                          {specialArticles?.map((specialarticle) => {
                            return (
                              <div className="tab-col" key={specialarticle.id}>
                                <div
                                  className="tab-data-audios"
                                  style={{ cursor: "pointer" }}
                                >
                                  <a
                                    onClick={() => {
                                      navigate(
                                        `/articles/special/` + specialarticle.slug,
                                        {
                                          state: {
                                            articleId: specialarticle.id,
                                            articleName: specialarticle.name,
                                            articleSlug: specialarticle?.slug,
                                            special: window.location.pathname,
                                          },
                                        }
                                      );
                                    }}
                                  >
                                    <img
                                      className="img-fluid"
                                      src={
                                        (specialarticle.lyricsHash = DefaultArticle)
                                      }
                                      onError={(e) => {
                                        e.currentTarget.src = DefaultArticle;
                                      }}
                                      alt="E-books"
                                      title={specialarticle.name}
                                    />
                                    <p className="mb-0 mt-3">
                                      {specialarticle.name.length > 50 ? ".." : ""}
                                      {specialarticle.name}
                                    </p>
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div
                          className="text-center lengthdetails">
                          <Link
                            to={`/articles`}
                            // to={`/articles/special`}
                            className="view-service-btn"
                            style={{
                              color: "#3D2B31",
                              backgroundColor: "#ff4e2a",
                              borderRadius: "5px",
                              // color: "#fff",
                              cursor: "pointer",
                              fontFamily: "ChanakyaUni",
                              fontSize: "22px",
                              // padding: "5px 12px",
                              padding: "5px",
                              display: "flex",
                              justifyContent: "center",
                              marginBottom: "35px",
                            }}
                          >
                            {t("view_all_tr")}
                            <p style={{ margin: "0px 8px" }}>{articleLength}</p>
                            {t("Article_view_tr")}
                          </Link>
                        </div>
                      </div>

                      <div
                        className="tab-pane fade"
                        id="divine-quotes"
                        role="tabpanel"
                        // style={{ overflow: "hidden" }}
                        aria-labelledby="divine-quotes-tab"
                      >
                        <div
                          className="gst-page-content"
                          style={{ gridGap: "26px !important" }}
                        >
                          {/* <ImageGroup> */}
                          <ul
                            className="images bgcolor"
                            style={{
                              // width: "90%",
                              display: "grid",
                              gridTemplateColumns:
                                "repeat(auto-fit, minmax(200px, 1fr))",
                              gridGap: "20px",
                              listStyle: "inside",
                              margin: 0,
                              padding: 0,
                              height: "180px",
                            }}
                          >
                            {quotes?.slice(0, itemsToShow)
                              ?.map((divquote: any, index: number) => {
                                return (
                                  <li key={divquote?.id} >
                                    <img
                                      onClick={() => openCarousel(index)}
                                      src={divquote?.quotesPath}
                                      alt="image"
                                      style={{ width: "80%" }}
                                      onMouseEnter={() => {
                                        setHoverId(index);
                                      }}
                                      onMouseLeave={() => setHoverId("")}
                                    />
                                    {hoverId === index && (
                                      <a
                                        onMouseEnter={() => {
                                          setHoverId(index);
                                        }}
                                        onMouseLeave={() => setHoverId("")}
                                        id="download"

                                        // href={
                                        //   `${process.env.REACT_APP_API_URL}/api/Quotes/` +
                                        //   divquote.id +
                                        //   "/quote?t=" +
                                        //   "&download_attachment=true"
                                        // }
                                        title="Download"
                                        style={{ cursor: "pointer" }}
                                      >
                                        <img
                                          onClick={(e: any) => {
                                            handleDownload(quotes?.[index]?.quotesPath)
                                          }}
                                          alt="imgdownload"
                                          src={imgdownload}
                                          className="img-fluid absolute top-2 left-2"
                                          style={{
                                            height: "40px",
                                            width: "40px",
                                            margin: "10px",
                                            position: "absolute",
                                            top: "0",
                                            left: "20%"
                                          }}
                                        />
                                      </a>
                                    )}
                                  </li>
                                );
                              })}
                          </ul>
                          {/* </ImageGroup> */}
                        </div>
                        <div
                          className="text-center lengthdetails">
                          <Link
                            to={`/divinequotes`}
                            className="view-service-btn"
                            style={{
                              color: "#3D2B31",
                              backgroundColor: "#ff4e2a",
                              borderRadius: "5px",
                              // color: "#fff",
                              cursor: "pointer",
                              fontFamily: "ChanakyaUni",
                              fontSize: "22px",
                              // padding: "5px 12px",
                              padding: "5px",
                              display: "flex",
                              justifyContent: "center",
                              marginBottom: "35px",
                              marginTop: "50px",
                            }}
                          >
                            {t("view_all_tr")}
                            <p style={{ margin: "0px 8px" }}>{divineQuoteLength}</p>
                            {t("Divine_Quotes_view_tr")}
                          </Link>
                        </div>
                      </div>

                      <div
                        className="tab-pane fade"
                        id="magazine"
                        role="tabpanel"
                        aria-labelledby="magazine-tab"
                        style={{ overflow: "hidden" }}
                      >
                        <div
                          className="tab-row"
                          style={{
                            textAlign: "center",
                            display: "flex",
                            justifyContent: "center",
                            padding: "20px 0 35px 0",
                          }}
                        >
                          {magzines && magzines?.map((magzines: any) => {
                            return (
                              <div className="tab-col" key={magzines.id}>
                                <div
                                  className="tab-data-audios"
                                  style={{ cursor: "pointer" }}
                                >
                                  <a
                                    onClick={() => {
                                      magzineNavigate(
                                        magzines.productId,
                                        magzines.magazineLangauge,
                                        magzines.slug,
                                        magzines.name
                                      );
                                    }}
                                  >
                                    <img
                                      // className="img-fluid"
                                      src={
                                        (magzines.coverPageThumbPath)
                                      }
                                      width="150"
                                      height="212"
                                      alt="Magzines"
                                      title={magzines.name}
                                    />
                                    <p className="mb-0 mt-3">
                                      {magzines.name.length > 50 ? ".." : ""}
                                      {magzines.name}
                                    </p>
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}
          <div
            // className="newcontainer"
            style={{
              backgroundColor: "#fff0ce",
              marginTop: 0,
              paddingBottom: "40px",
            }}
          >
            <div
              className="container"
              style={{
                maxWidth: "1200px",
                margin: "0 auto",
              }}
            >
              {windowWidth < 768 && (
                <div style={{ paddingTop: 15 }}>
                  <div
                    style={{
                      textAlign: "center",
                      fontWeight: 500,
                      color: "#3d2b31",
                      fontSize: "18px",
                      border: "1px dashed rgb(233 163 156)",
                      padding: 2.5,
                      backgroundColor: "#f5e5b8",
                    }}
                  >
                    {t("download_button")}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "center" }}>
                {windowWidth < 768 && (
                  <>
                    <div
                      className="card"
                      style={{
                        width: "276px",
                        boxShadow:
                          "0 4px 8px 0 rgba(244, 196, 48, 0.2), 0 6px 20px 0 rgba(244, 196, 48, 0.19)", // Light saffron box-shadow
                        border: "none",
                        borderRadius: "0.5rem",
                        padding: "15px 10px",
                        margin: 24,
                      }}
                    >
                      <div
                        className=" d-flex justify-content-center align-items-center"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          cursor: "pointer"
                        }}
                        onClick={() => {
                          openUrl();
                        }}
                      >
                        <i
                          className="fa fa-download fa-3x"
                          aria-hidden="true"
                          style={{ color: "#ff9237", fontSize: "35px" }}
                        ></i>
                      </div>

                      <h3
                        style={{
                          color: "#585858",
                          fontSize: "1.2rem",
                          textAlign: "center",
                          fontWeight: 600,
                        }}
                        className="mt-2"
                      >
                        {t("download_mobile_app_tr")}
                      </h3>
                    </div>
                  </>
                )}
              </div>
              <div className="row mt-5">
                <div className="col-md-6 " style={{ paddingTop: "10px" }}>
                  {windowWidth >= 768 && (
                    <h4
                      style={{
                        color: "#d11501",
                        fontWeight: 700,
                        fontSize: "30px",
                        margin: "10px 0 35px",
                      }}
                      className=""
                    >
                      {t("Gita_Seva_Trust_tr")}
                    </h4>
                  )}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginTop: windowWidth <= 768 ? "-45px" : "",
                    }}
                  >
                    <img src={krishnaImg} style={{ width: "85%" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <div
                      className="mt-3"
                      style={{ width: "85%" }}
                      dangerouslySetInnerHTML={createMarkup()}
                    ></div>
                  </div>
                  <div style={{ width: "90%" }}>
                    <p
                      className="read-more-button"
                      onClick={() => navigate("/about")}
                      style={{
                        textAlign: "end",
                        color: "#d11501",
                        fontSize: "18px",
                        cursor: "pointer",
                      }}
                    >
                      {t("Read_More_tr")}
                    </p>
                  </div>
                </div>


                {isCarouselOpen && quotes && quotes.length > 0 && (
                  <div
                    style={{
                      position: "fixed",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      zIndex: 1000,
                    }}
                  >
                    <button
                      onClick={closeCarousel}
                      style={{
                        position: "absolute",
                        top: "20px",
                        right: "20px",
                        background: "none",
                        border: "none",
                        color: "white",
                        fontSize: "30px",
                        cursor: "pointer",
                        zIndex: 1001,
                      }}
                    >
                      &times;
                    </button>
                    <button
                      onClick={(e: any) => handleDownload(quotes?.[currentImageIndex]?.quotesPath)}
                      style={{
                        position: "absolute",
                        top: "20px",
                        right: "60px",
                        background: "none",
                        border: "none",
                        color: "white",
                        fontSize: "30px",
                        cursor: "pointer",
                        zIndex: 1001,
                      }}
                    >
                      <FontAwesomeIcon icon={faDownload} style={{ fontSize: '20px' }} />
                    </button>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                      }}
                    >
                      <img
                        src={quotes?.[currentImageIndex]?.quotesPath}
                        alt={`Divine Quote ${currentImageIndex + 1}`}
                        style={{
                          height: 800,
                          width: 'auto',
                          objectFit: 'contain',
                          borderRadius: '8px',
                        }}

                        onError={(e) => {
                          e.currentTarget.src = "https://placehold.co/800x600/CCCCCC/FFFFFF?text=Image+Not+Found";
                        }}
                      />
                    </div>

                    <button
                      onClick={goToPreviousImage}
                      style={{
                        background: "rgba(255, 255, 255, 0.5)",
                        border: "none",
                        padding: "10px 15px",
                        cursor: "pointer",
                        fontSize: "24px",
                        color: "#333",
                        position: 'absolute',
                        left: "20px",
                        borderRadius: "5px",
                        zIndex: 1001,
                        transform: "translateY(-50%)",
                        top: "50%",
                      }}
                    >
                      &#10094;
                    </button>

                    <button
                      onClick={goToNextImage}
                      style={{
                        background: "rgba(255, 255, 255, 0.5)",
                        border: "none",
                        padding: "10px 15px",
                        cursor: "pointer",
                        fontSize: "24px",
                        color: "#333",
                        position: 'absolute',
                        right: "20px",
                        borderRadius: "5px",
                        zIndex: 1001,
                        transform: "translateY(-50%)",
                        top: "50%",
                      }}
                    >
                      &#10095;
                    </button>
                  </div>
                )}
                <div className="col-md-6">
                  <ContactPage />
                </div>
              </div>
            </div>
            <LogInModel opens={isLogin} onCloses={() => setIsLogin(false)} onLoginStateChange={handleLoginStateChange} />
          </div>
        </div>
      )}
    </>
  );
};
export default HomePage;
