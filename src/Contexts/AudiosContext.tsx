/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from "react";
import AudioPlayer from "../Services/AudioPlayer";
import AudiosService from "../Services/Audios";
import VideoService from "../Services/VideoPlayer";
import { useLocation, useNavigate } from "react-router-dom";
import * as CryptoJS from "crypto-js";

export interface IAudioItem {
  ctime: number;
  id: string;
  name: string;
  author: string;
  playing: boolean;
  audioPath: string;
  audioUrl: string;
  pravachanPath: string;
  pravachanUrl: string;
  lyricsPath: string;
  lyricsHash: string;
  index: number;
  slug: string;
}
interface IAudiosContextProps {
  isMin: boolean,
  setMin: React.Dispatch<React.SetStateAction<boolean>>;
  isMinimise: boolean;
  setIsMinismise: React.Dispatch<React.SetStateAction<boolean>>;
  audiosList: IAudioItem[];
  currentAudio: IAudioItem | null;
  setAudiosList: React.Dispatch<React.SetStateAction<IAudioItem[]>>;
  playAudio: (id: string, index: number, audioSlug: string) => void;
  close: () => void;
  next: () => void;
  prev: () => void;
  favaddremove: () => void;
  isLiked: boolean,
  message: string,
  lyrt: () => string;
  playbackspeed: (e: any) => void;
  showList: boolean;
  setShowList: React.Dispatch<React.SetStateAction<boolean>>;
  playingAudio: boolean;
  setPlayingAudio: any;
  playVideo: boolean;
  setPlayVideo: any;
  refAudio: any;
  state: any
}

const AudioContext = React.createContext<IAudiosContextProps>({} as any);
export function AudioProvider(props: { children: any }) {
  const [currentAudio, setCurrentAudio] = useState<IAudioItem | null>(null);
  const [audiosList, setAudiosList] = useState<IAudioItem[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [audioIndex, setAudioIndex] = useState<any>(0);
  const [lyrtxt, setlyrtxt] = useState("");
  const [audioId, setaudioId] = useState("");
  const [Type, setType] = useState<any | undefined>(undefined);
  const [isMinimise, setIsMinismise] = useState<boolean>(false);
  const [isMin, setMin] = useState<boolean>(false);
  const [showList, setShowList] = useState<boolean>(true);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [message, setMessage] = useState("");
  const [playingAudio, setPlayingAudio] = useState<boolean>(false);
  const [playVideo, setPlayVideo] = useState<boolean>(false);
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  const refAudio = useRef(null);
  const location = useLocation();
  const state = location.state as {
    audioId: string,
    audioslug: string,
    sorting: number,
    index: number,
    audiocat: string,
    audioAuthor: string
  }

  const playAudio = (id: string, index: number, audioSlug: string) => {
    debugger
    console.log("state", state?.audioId);
    const currentTime = new Date().toISOString();
    setAudioIndex(index)
    setaudioId(id);
    audioSlug
      ? isMinimise === false && navigate(`/${localStorage.getItem("type")}/` + audioSlug)
      : isMinimise === false && navigate(`/${localStorage.getItem("type")}/` + currentAudio?.slug)
    let url: any = localStorage.getItem("type")
    VideoService.updateUserActivity(url, id, currentTime).then((response) => {
      // console.log(response)
    })
  };

  const close = () => {
    setAudiosList([]);
    setaudioId("");
    setCurrentAudio(null);
  };

  const next = () => {
    setAudioIndex(
      audioIndex < audiosList.length - 1
        ? audioIndex + 1
        : audiosList.length - 1 === audioIndex
          ? 0
          : audiosList.length
    );
    setCurrentAudio({
      ...audiosList[audiosList.length - 1 === audioIndex ? 0 : audioIndex + 1],
    });
    let ind = audiosList.length - 1 === audioIndex ? 0 : audioIndex + 1;
    let dt = audiosList[ind];
    playAudio(dt?.id, ind, dt?.slug);
  };

  const prev = () => {
    setAudioIndex(
      audioIndex === 0
        ? audiosList.length - 1
        : audioIndex < audiosList.length + 1
          ? audioIndex - 1
          : 0
    );
    setCurrentAudio({
      ...audiosList[
      audioIndex === 0
        ? audiosList.length - 1
        : audioIndex < audiosList.length + 1
          ? audioIndex - 1
          : 0
      ],
    });
    let ind =
      audioIndex === 0
        ? audiosList.length - 1
        : audioIndex < audiosList.length + 1
          ? audioIndex - 1
          : 0;
    let dt = audiosList[ind];
    playAudio(dt.id, ind, dt?.slug);
  };

  const getType = localStorage.getItem("type") as string
  const UserIdentity = localStorage.getItem("UserId") as any;

  const favaddremove = () => {
    if (!isLiked) {
      if (getType === "pravachans") {
        AudiosService.addPravachanFavourite(audioId).then((res) => {
          res.status && setIsLiked(true);
          setMessage(localStorage.getItem("lan")
            ? "ऑडियो को सफलतापूर्वक मेरी पसंद में जोड़ा गया है।"
            : "Audio has been successfully added to my favourites.")
        })
      } else if (getType === "DailySatsang") {
        AudiosService.addDailySatsangFavourite(audioId).then((res) => {
          res.status && setIsLiked(true);
          setMessage(localStorage.getItem("lan")
            ? "ऑडियो को सफलतापूर्वक मेरी पसंद में जोड़ा गया है।"
            : "Audio has been successfully added to my favourites.")
        })
      }
      else {
        AudiosService.addAudioFavourite(audioId).then((res) => {
          res.status && setIsLiked(true);
          setMessage(localStorage.getItem("lan")
            ? "ऑडियो को सफलतापूर्वक मेरी पसंद में जोड़ा गया है।"
            : "Audio has been successfully added to my favourites.")
        })
      }
    }
    else {
      if (getType === "pravachans") {
        AudiosService.removePravachanFaviourite(audioId).then((res) => {
          res.status && setIsLiked(false);
          setMessage(localStorage.getItem("lan")
            ? "ऑडियो को मेरी पसंद से हटा दिया गया है।"
            : "Audio has been removed from my favourites.");
        })
      } else if (getType === "DailySatsang") {
        AudiosService.removeDailySatsangFavourite(audioId).then((res) => {
          res.status && setIsLiked(false);
          setMessage(localStorage.getItem("lan")
            ? "ऑडियो को मेरी पसंद से हटा दिया गया है।"
            : "Audio has been removed from my favourites.");
        });
      } else {
        AudiosService.removeAudioFavourite(audioId).then((res) => {
          res.status && setIsLiked(false);
          setMessage(localStorage.getItem("lan")
            ? "ऑडियो को मेरी पसंद से हटा दिया गया है।"
            : "Audio has been removed from my favourites.");
        });
      };
    }
    setTimeout(() => setMessage(''), 5000);
  }

  const lyrt = () => {
    return lyrtxt;
  };

  const playbackspeed = () => {
    var audio = new Audio();
    audio.play();
    var speedlist = document.getElementById("speedlist");
    speedlist?.addEventListener("change", changeSpeed);
    function changeSpeed(e: any) {
      audio.playbackRate = e.target.value;
    }
    window.addEventListener("load", playbackspeed);
  };

  const LoadLyrics = (id: string) => {
    // Load lyrics script
    setTimeout(function () {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.id = "rabbitlyrics";
      script.src = "/assets/rabbitLyrics";
      document.body.appendChild(script);
      script.onload = function () {
      };
    }, 3000);

    var todayDate = new Date();

    var signKey = localStorage.getItem("SignKey");

    var token = localStorage.getItem("Token");

    const getSecureKey = (requestUrl: string) => {
      const currentUserId = localStorage.getItem("UserId") || "";

      // Format UTC date to match "yyyy-MM-dd HH:mm"
      const dvalue = todayDate.toISOString()
        .replace('T', ' ')  // Replace T with space
        .slice(0, 16);      // Get only yyyy-MM-dd HH:mm part

      const signKey = localStorage.getItem("SignKey") || "";
      const medium = "Website"; // Website medium

      if (!currentUserId || !signKey) {
        throw new Error("Missing required authentication data");
      }

      // Assemble payload string exactly like C# side
      const payload = `${currentUserId}|${dvalue}|${decodeURI(requestUrl)}|${signKey}|${medium}`;

      // Apply HMAC-SHA256 and encode to Base64
      const hash = CryptoJS.HmacSHA256(payload, signKey);
      const signature = CryptoJS.enc.Base64.stringify(hash);

      return signature;
    };

    var rawFile = new XMLHttpRequest();

    var timestamp = new Date().getTime();
    const encoded = btoa(timestamp.toString());

    var proc = //`${process.env.REACT_APP_API_URL}/api/Pravachans/`

      localStorage.getItem("type") === "pravachans"
        ? `${process.env.REACT_APP_API_URL}/api/Pravachans/`
        : localStorage.getItem("type") === "DailySatsang"
          ? `${process.env.REACT_APP_API_URL}/api/DailySatsang/`
          : `${process.env.REACT_APP_API_URL}/api/Audios/`;


    rawFile.open(
      "GET",
      // currentAudio?.lyricsPath == "" ? currentAudio.lyricsPath : "",
      proc + id + `/lyrics` + "?t=" + encoded,
      false
    );

    rawFile.setRequestHeader("Authorization", "Bearer " + token);
    var xhader = getSecureKey(proc + id + `/lyrics` + "?t=" + encoded)
    rawFile.setRequestHeader("X-Signature", xhader);
    rawFile.setRequestHeader("X-Plateform", "1");
    rawFile.onreadystatechange = function () {
      if (rawFile.readyState === 4) {
        if (rawFile.status === 200 || rawFile.status === 0) {
          var allText = "";
          allText = rawFile.responseText;
          setlyrtxt(allText);
        } else if (rawFile.status === 404) {
          setlyrtxt("");
          allText = "";
        }
      }
    };
    rawFile?.send();
  };

  useEffect(() => {
    // Only make API call if user is logged in and there's a valid audioId
    if (audioId && UserIdentity && localStorage.getItem("Token")) {
      AudiosService.getaudioandpravachanbyid(audioId, UserIdentity).then((res) => {
        if (res.status) {
          setIsLiked(res?.result?.isFavourite)
        }
      })
    } else {
      // Reset isLiked to false when no user or no audio
      setIsLiked(false)
    }
  }, [audioId, UserIdentity]) // Remove isLiked from dependencies to prevent infinite loop

  useEffect(() => {
    setIsLoaded(true);
  }, [currentAudio]);

  useEffect(() => {
    if (audioIndex === undefined || NaN) {
      setAudioIndex(3)
    }
  }, [currentAudio, audioIndex, next, prev])

  useEffect(() => {
    const token = localStorage.getItem("Token");
    setType(localStorage.getItem("type"));
    if (audioId && token) {
      setLoading(true);
      AudioPlayer.getAudiosById(audioId, Type).then((res) => {
        if (res.status) {
          setCurrentAudio(null);
          setCurrentAudio({ ...res.result, playing: true });
          setLoading(false);
        }
      });

      if (currentAudio?.lyricsPath !== "") LoadLyrics(audioId);
    }
  }, [audioId, Type, location]);

  useEffect(() => {
  //   // Example URL: /audio/srimad-bhagwadgita-tattva-vivechani
    const pathParts = location.pathname.split("/");
    const slugFromUrl = pathParts[pathParts.length - 1];

  //   if (slugFromUrl && slugFromUrl !== "" && !currentAudio) {
  //     // Fetch the audio details based on slug
  //     AudioService.getAudioBySlug(slugFromUrl)
  //       .then((res) => {
  //         if (res?.id) {
  //           setCurrentAudio(res);
  //           // 🔥 Auto-play once audio info is ready
  //           playAudio(res.id, 0, slugFromUrl);
  //         }
  //       })
  //       .catch((err) => console.error("Auto-play fetch error:", err));
  //   }
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isMin,
        setMin,
        isMinimise,
        setIsMinismise,
        currentAudio,
        playAudio,
        audiosList,
        setAudiosList,
        close,
        next,
        prev,
        isLiked,
        message,
        favaddremove,
        lyrt,
        playbackspeed,
        showList,
        setShowList,
        playingAudio,
        setPlayingAudio,
        playVideo,
        setPlayVideo,
        refAudio,
        state
      }}
      {...props}
    />
  );
}
export function useAudio() {
  const context = React.useContext(AudioContext);
  if (context === undefined) {
    throw new Error(`useAudio must be used within a AudioProvider`);
  }
  return context;
}
