import { useEffect, useRef, useState } from "react";
import { useAudio } from "../Contexts/AudiosContext";
import AudioPlayer from "../Services/AudioPlayer";
import closeimg from "../Images/close-C.png";
import mni from "../Images/minimize-C.png";
import arrowleft from "../assets/img/arrowleft.png"
import gitalogoMain from "../assets/img/logo_Main.png"
import AudioLyrics from "../Components/AudioLyrics";
import i18n, { _get_i18Lang } from "../i18n";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import WithoutLyrics from "../Images/audiolyrics.svg";
import WithLyrics from "../Images/audiowithoutlyrics.svg";
import Play from "../Images/songPlay.svg";
import Pause from "../assets/audioPlayer/img/bgorangepause.svg";
import { LogInModel } from "./LoginModel";

const AudioPlayerPage = ({ match }: any) => {
  const navigate = useNavigate();
  const {
    // isMin,
    // setMin,
    setAudiosList,
    setIsMinismise,
    audiosList,
    playAudio,
    currentAudio,
    close,
    showList,
    playingAudio,
    setPlayingAudio,
  } = useAudio();

  const location = useLocation();
  const { t } = useTranslation();
  const state = location.state as {
    audioId: string;
    sorting: string;
    index: number;
    audiocat: string;
    audioAuthor: string,
    title: string,
    audioslug: string,
    pageNum: number,
    otherpreacher: boolean
  };

  const catId = useRef<string | any>(state?.audiocat! || "");
  const auid = useRef<string | undefined>(state?.audioId! || "");

  const [Type, setType] = useState<any | undefined>(
    localStorage.getItem("type")
  );

  const [logIn, setLogIn] = useState<boolean>(false);

  const closeModal = () => {
    setLogIn(false);
    navigate(-1)
  };

  const handleLoginStateChange = async (newState: any) => {
    console.log("loggedIn");
  };

  function getPaginationRange(pageNumber: any, itemsPerPage: any) {
    // Ensure both values are valid positive integers
    if (!Number.isInteger(pageNumber) || pageNumber <= 1) {
      return { start: 0, length: Math.max(0, itemsPerPage) };
    }

    if (!Number.isInteger(itemsPerPage) || itemsPerPage <= 0) {
      return { start: 0, length: 0 };
    }

    const start = (pageNumber - 1) * itemsPerPage;
    const length = itemsPerPage;

    return { start, length };
  }

  // Example usage:
  const pageNumber = state?.pageNum;
  const itemsPerPage = 12;
  const { start, length } = getPaginationRange(pageNumber, itemsPerPage);

  useEffect(() => {
    if (localStorage.getItem("Token")) {
      setType(localStorage.getItem("type"));
      AudioPlayer.getAudioPlayer(
        _get_i18Lang(),
        start,
        length,
        false,
        state?.audiocat || "",
        state?.audioAuthor || "",
        "",
        state?.sorting! || "",
        "",
        false,
        Type,
        // state?.otherpreacher
        // window?.location.pathname === "/audio" ? "audios" : "pravachans",
      ).then((res) => {
        if (res?.status) {
          debugger
          setIsMinismise(false);
          // setMin(false)
          // state?.audioAuthor ? 
          setAudiosList(res.result.items)
          //  : setAudiosList(initialArray)
          playAudio(state?.audioId!, state?.index, state?.audioslug);
          // const element = document.getElementById(state?.audioId);
          const element = document.getElementById(state?.title)
          element?.scrollIntoView();
        }
      })
    } else {
      setLogIn(true);
    }
  }, [auid, i18n.language, catId]);

  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="">
      <div
        className="row bgimage"
        style={{
          borderBottomColor: "black",
          marginRight: "0px",
          // width: size.width, height: size.height
        }}
      >
        <div
          className="col-xl-3 col-lg-4"
          style={{ display: "block" }}
        >
          <div className="songSidebar">
            <div className="ralated-logo">
              <a
                href="javascript:void(0)"
                title="back"
                onClick={() => {
                  navigate(`/${Type}`)
                  setIsMinismise(true);
                }}
                style={{ padding: "5px" }}
              >
                <img
                  src={arrowleft}
                  style={{ verticalAlign: "top", margin: "10px", filter: "invert(100%)" }}
                  width="30"
                />
              </a>
              <img src={gitalogoMain} />
            </div>
            <div className="relatedaudiotitle">
              {t("Related_audios_tr")}
            </div>
            <div className="songCategories">
              {audiosList.map((a, i) => (
                <div key={a?.id}>
                  <div
                    id={a?.id}
                    style={{
                      height: "75px",
                      cursor: "pointer",
                      borderBottom: "1px solid #ebe8dd",
                      paddingTop: "5px",
                      overflow: "hidden",
                      display: "flex"
                    }}
                  >
                    <img
                      src={
                        a.id === currentAudio?.id
                          ? playingAudio
                            ? Play   // Show Pause icon if the current audio is playing
                            : Pause    // Show Play icon if the current audio is selected but paused
                          : a.lyricsHash === null || a.lyricsHash === undefined
                            ? WithoutLyrics
                            : WithLyrics
                      }
                      alt=""
                      width="19%"
                    />

                    <div
                      style={{ marginLeft: "10px" }}
                      // variant={a.id === currentAudio?.id ? "link" : "light"}
                      onClick={() => {
                        playAudio(a.id, i, a.slug);
                      }}
                    >
                      <p style={{
                        marginTop: a.author === "" || size.width < 1400 ? "15px" : "5px",
                        marginBottom: 0,
                        fontWeight: 600,
                        color: a.id === currentAudio?.id ? "#fd7e35 " : "#FFA80F",
                        paddingTop: "0px",
                        fontFamily: 'ChanakyaUni',
                        fontSize: '22px',
                        textAlign: "justify",
                        textDecoration: "none",
                        wordBreak: "break-all"
                      }}>
                        {a.name != null && a.name.length > 30
                          ? size.width > 1400 ? a.name.slice(0, 29) + "..." : a.name.slice(0, 27) + "..."
                          : a.name}
                      </p>
                      <p style={{ color: "#535353", margin: "0", fontSize: "18px", fontWeight: "400", fontFamily: 'ChanakyaUni' }}>
                        {a.author != null || undefined ? a.author : ""}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
              <br />
            </div>
          </div>
        </div>

        <div className="col-xl-9 col-lg-8 no-copy" style={{ padding: 0, margin: 0 }}>
          <div className="closeTab">
            <a>
              <img
                alt=""
                src={mni}
                style={{ marginLeft: "10px" }}
                className="pe-sm-2"
                onClick={() => {
                  setIsMinismise(true);
                  // setMin(true)
                  // navigate(`/${Type}/`)
                  navigate(`/${Type}`);
                }}
              ></img>
            </a>

            <a>
              <img
                alt=""
                src={closeimg}
                onClick={() => {
                  close();
                  navigate(`/${Type}`);
                  setPlayingAudio(false);
                  // navigate(-1)
                }}
              />
            </a>
          </div>
          <AudioLyrics />
        </div>
      </div>
      <LogInModel opens={logIn} onCloses={closeModal} onLoginStateChange={handleLoginStateChange} />
    </div>
  );
};
export default AudioPlayerPage;