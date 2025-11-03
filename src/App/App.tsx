import React, { useEffect, useState } from "react";
import { BrowserRouter, useLocation, useNavigate, useParams } from "react-router-dom";
import { UserProvider } from "../Contexts/UserContext";
import { AudioProvider } from "../Contexts/AudiosContext";
import AppRoutes from "./AppRoutes";
import Loading from "../Components/Loading";
import { LocaleProvider } from "../Contexts/LocaleContext";
import AudioPlayer from "../Components/AudioPlayer";
import { CookiesProvider } from "react-cookie";
import 'react-toastify/dist/ReactToastify.css';
import { VideoProvider } from "../Contexts/VideosContext";
import VideoDialog from "../Pages/VideoDialog";
import VideoDialogWrapper from "../Contexts/VideoDialogWrapper";
import InternetPage from "../Pages/NoInternetConnection";
import BooksService from "../Services/Books";
import GeetGovindServices from "../Services/GeetGovind";
import KalyansServices from "../Services/Kalyan";
import KalpataruServices from "../Services/Kalpataru";
import VivekService from "../Services/Vivekvani";
import ArticlesService from "../Services/Articles";
import AudioPlayerService from "../Services/AudioPlayer";

function DebugLocation() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const UserIdentity = localStorage.getItem("UserId") as any;

  const fetchData = async () => {
    const parts = location.pathname.split("/");
    const type = parts[1] || "";
    let whatis = parts[2] || "";
    const author = parts[3] || "";
    const book = parts[4] || "";

    console.log("loc", location);

    console.log("🔗 Full URL:", window.location.href);
    console.log("📄 Pathname:", location.pathname);
    console.log("❓ Search:", location.search);
    console.log("🧭 Hash:", location.hash);
    console.log("🧭 Author Slug:", author);
    console.log("📘 Book Slug:", book);
    console.log("type", type);
    console.log("kya--", whatis);

    console.log(window?.location?.pathname);

    function isMongoId(str: string) {
      return /^[0-9a-fA-F]{24}$/.test(str);
    }

    try {

      if (window.location.pathname.includes("/books/") && whatis != undefined) {
        debugger
        if ((whatis != "undefined" && whatis != "")) {
          let str = "";
          if (!isMongoId(whatis)) {
            whatis = "slug-" + whatis;
          }
          debugger
          const response = await BooksService.getCurrentBook(
            whatis,
            UserIdentity !== "" ? UserIdentity : ""
          )

          navigate(`/books/` + response?.result?.slug, {
            state: {
              bookId: response?.result?.id,
              bookName: response?.result?.name,
              bookSlug: response?.result?.slug,
            },
          });
        }
      } else {
        navigate('/books');
      }

      if (window?.location?.pathname?.includes("/geetgovind/") && whatis != undefined) {
        if ((whatis != "undefined" && whatis != "")) {
          let str = "";
          if (!isMongoId(whatis)) {
            whatis = "slug-" + whatis;
          }
          const response = await GeetGovindServices.getcurrentMagazine(
            "slug-" + whatis,
            UserIdentity !== "" ? UserIdentity : ""
          )
          navigate(`/geetgovind/` + response?.result?.slug, {
            state: {
              MonthId: response?.result?.id,
              bookName: response?.result?.name,
              slug: response?.result?.slug
            }
          })
        }
      } else {
        navigate('/geetgovind')
      }

      if (window?.location?.pathname?.includes("/kalyan/") && whatis != undefined) {
        if ((whatis != "undefined" && whatis != "")) {
          let str = "";
          if (!isMongoId(whatis)) {
            whatis = "slug-" + whatis;
          }
          const response = await KalyansServices.getcurrentKalyan(
            "slug-" + whatis,
            UserIdentity !== "" ? UserIdentity : ""
          )
          navigate(`/kalyan/` + response?.result?.slug, {
            state: {
              kalyanId: response?.result?.id,
              kalyanSlug: response?.result?.slug,
              bookName: response?.result?.name,
            },
          })
        }
      } else {
        navigate('kalyan')
      }

      if (window?.location?.pathname?.includes("/kalyanakalpataru/") && whatis != undefined) {
        if ((whatis != "undefined" && whatis != "")) {
          let str = "";
          if (!isMongoId(whatis)) {
            whatis = "slug-" + whatis;
          }
          const response = await KalpataruServices.getcurrentKalpatarul(
            "slug-" + whatis,
            UserIdentity !== "" ? UserIdentity : ""
          )
          navigate(`/kalyanakalpataru/` + response?.result?.slug, {
            state: {
              kalpatruId: response?.result?.id,
              kalpatruSlug: response?.result?.slug,
              bookName: response?.result?.name,
            },
          });
        }
      } else {
        navigate('kalyanakalpataru')
      }

      if (window?.location?.pathname?.includes("/vivekvani/") && whatis != undefined) {
        if ((whatis != "undefined" && whatis != "")) {
          let str = "";
          if (!isMongoId(whatis)) {
            whatis = "slug-" + whatis;
          }
          const response = await VivekService.VikekDetailService(
            "slug-" + whatis,
            UserIdentity !== "" ? UserIdentity : ""
          )
          navigate(`/vivekvani/` + response?.result?.slug, {
            state: {
              vivekId: response?.result?.id,
              vivekName: response?.result?.name,
              vivekSlug: response?.result?.slug
            },
          });
        }
      } else {
        navigate('/vivekvani')
      }

      if (window?.location?.pathname?.includes("/articles/") && whatis != undefined) {
        if ((whatis != "undefined" && whatis != "")) {
          let str = "";
          if (!isMongoId(whatis)) {
            whatis = "slug-" + whatis;
          }
          const response = await ArticlesService.getArticlesDetail(
            "slug-" + whatis,
            UserIdentity || ""
          )
          navigate(`/articles/` + response?.result?.slug, {
            state: {
              articleId: response?.result?.id,
              articleName: response?.result?.name,
              articleSlug: response?.result?.slug,
              // authorId: state?.authorId,
              // authorName: state?.authorName,
              // special: window?.location?.pathname,
            },
          });
        }
      } else {
        navigate('/vivekvani')
      }

      if (window?.location?.pathname?.includes("/audios/") || window?.location?.pathname?.includes("/pravachans/") ||
        window?.location?.pathname?.includes("/DailySatsang/") && whatis != undefined) {
        debugger
        const response = await AudioPlayerService.getAudiosById(
          "slug-" + whatis,
          type
        )
        debugger
        console.log("response",response?.result);
        
        navigate(`/audios/` + response?.result?.slug, {
          state: {
            audioId: response?.result?.id, 
            audioslug: response?.result?.slug
          },
        });
      } else {
        navigate("/audios")
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      // setLoading(false); // Hide loader after fetching
    }
  }

  useEffect(() => {
    setLoading(false);
    fetchData();
  }, []);

  return null;
}

function App(props: any) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return (
    isOnline ? (
      <LocaleProvider>
        <CookiesProvider>
          <UserProvider>
            <React.Suspense fallback={<Loading />}>
              <BrowserRouter>
                <VideoProvider>
                  <AudioProvider>
                    {/* <React.Suspense fallback={<Loading />}> */}
                    <DebugLocation />
                    <AppRoutes />
                    <AudioPlayer />
                    <VideoDialogWrapper />
                  </AudioProvider>
                </VideoProvider>
              </BrowserRouter>
            </React.Suspense>
          </UserProvider>
        </CookiesProvider>
      </LocaleProvider>
    ) : (
      <InternetPage />
    )
  );
}

export default App;
