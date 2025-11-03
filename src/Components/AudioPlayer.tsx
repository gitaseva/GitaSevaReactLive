import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAudio } from "../Contexts/AudiosContext";
import imgdownload from "../assets/audioPlayer/img/download.svg";
import imgrepeatOn from "../assets/audioPlayer/img/repeatON.svg";
import imgrepeatOff from "../assets/audioPlayer/img/repeatOFF.svg";
import imgback from "../assets/audioPlayer/img/whiteprevious.svg";
import imgforward from "../assets/audioPlayer/img/whitenext.svg";
import imginfo from "../assets/audioPlayer/img/info.svg";
import imgclose from "../assets/audioPlayer/img/whitecancel.svg";
import imgmaximize from "../assets/img/max.png";
import imgpause from "../assets/audioPlayer/img/Pause.svg";
import imgplay from "../assets/audioPlayer/img/bgorangepause.svg";
import volumeIcon from "../Images/volume_up.svg";
import muteIcon from "../Images/volume_off.svg"
import "../Styles/Audios.css";
import { ProgressBar } from "react-bootstrap";
import Favadd from "../assets/img/Like -Fill 1.svg";
import Favicon from "../assets/img/Like-Stroke 1.svg";
import AudiosService from "../Services/Audios";
import { AudioInfoDialog } from "../Pages/AudioInfoDialog";
import { useVideo } from "../Contexts/VideosContext";

const AudioPlayer = () => {
  const navigate = useNavigate();
  const {
    isMin,
    setMin,
    currentAudio,
    isMinimise,
    setIsMinismise,
    close,
    next,
    prev,
    isLiked,
    favaddremove,
    playingAudio,
    setPlayingAudio,
    playVideo,
    setPlayVideo,
  } = useAudio();

  const refAudio = React.useRef<HTMLAudioElement>(null);
  const { refVideo, onReady, playingVideo, setPlayingVideo } = useVideo();

  const [cTime, setCTime] = useState(0);
  const [aLength, setALength] = useState(0);

  const [audioinfoDialog, setAudioinfoDialog] = useState(false);
  const [downloadTrue, setDownloadTrue] = useState<boolean>(false)
  const [currentAudioId, setCurrentAudioId] = useState(currentAudio?.id);

  const [volume, setVolume] = useState(0.8); // Default volume at 50%

  const [isMuted, setIsMuted] = useState(false); // Mute state

  const [prevVolume, setPrevVolume] = useState(0.5); // Store volume before mute

  const handleVolumeChange = (e: any) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (refAudio.current) {
      refAudio.current.volume = newVolume;
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      // Unmute and restore previous volume
      setVolume(prevVolume);
      if (refAudio.current) {
        refAudio.current.volume = prevVolume;
      }
      setIsMuted(false);
    } else {
      // Mute and save current volume
      setPrevVolume(volume);
      setVolume(0);
      if (refAudio.current) {
        refAudio.current.volume = 0;
      }
      setIsMuted(true);
    }
  }

  const closeInfoModel = () => {
    setAudioinfoDialog(false)
  }

  function formatCurrentTime(seconds: any) {
    var hours: any = Math.floor(seconds / 3600);
    var minutes: any = Math.floor((seconds % 3600) / 60);
    var remainingSeconds: any = Math.floor(seconds % 60);
    if (remainingSeconds < 10) {
      remainingSeconds = "0" + remainingSeconds;
    }
    if (minutes < 10) {
      minutes = "0" + minutes;
    }
    return hours + ":" + minutes + ":" + remainingSeconds;
  }

  function formatLastMinuteAndSecond() {
    var hours: any = Math.floor(aLength / 3600);
    var lastMinute: any = Math.floor((aLength % 3600) / 60);;
    var lastSeconds: any = Math.floor(aLength % 60);
    if (lastSeconds < 10) {
      lastSeconds = "0" + lastSeconds;
    }
    if (lastMinute < 10) {
      lastMinute = "0" + lastMinute;
    }
    return hours + ":" + lastMinute + ":" + lastSeconds;
  }

  function onLoadedMetadata(event: any) {
    setALength(event.target.duration);
  }

  const audioId = currentAudio?.id as any

  const setAudioInfoDialog = () => {
    if (audioinfoDialog) {
      setAudioinfoDialog(false);
    } else {
      setAudioinfoDialog(true);
    }
  };

  const [isRepeating, setIsRepeating] = useState(false);

  const repeataudio = () => {
    setIsRepeating(!isRepeating);
  };

  const downloadAudio = (imagePath: any) => {
    const imageUrl = imagePath;
    const link = document.createElement('a');
    link.href = imageUrl; link.download = 'image.jpg';
    document.body.appendChild(link); link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    // Update volume when isMuted changes
    if (refAudio.current) {
      refAudio.current.muted = isMuted;
      // refAudio?.current?.play()
    }
  }, [isMuted]);

  useEffect(() => {
    if (audioId !== currentAudioId) {
      setDownloadTrue(false);
      setCurrentAudioId(audioId);
      localStorage.setItem("AudioId", audioId)
    }
  }, [audioId, currentAudioId]);

  useEffect(() => {
    if (playingVideo) {
      refAudio?.current?.pause()
    }
    else (
      setPlayingVideo(false)
    )
  })

  const [isMobile, setIsMobile] = useState(window.innerWidth < 1280);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1280);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      {currentAudio?.id ? (
        <div
          className="playaudio backcolor music-player"
          style={{ color: "white", fontSize: "16px", display: !isMobile ? "flex" : "", justifyContent: !isMobile ?  "unset" : "center" }}
          title={currentAudio?.name}
        >
          <div className="column" style={{ width: "25%", textAlign: "center",display: !isMobile ? "block" : "none"  }}>
            {currentAudio == null ? (
              "no record found"
            ) : (
              <div>
                <audio
                  muted={isMuted}
                  ref={refAudio}
                  id={`audio-${currentAudio.id}`}
                  autoPlay={true}
                  loop={isRepeating}
                  src={
                    currentAudio.audioUrl != null
                      ? currentAudio.audioUrl
                      : currentAudio.pravachanUrl
                  }
                  onPlay={() => {

                    setPlayingAudio(true);

                  }
                  }
                  onPause={() => {
                    setPlayingAudio(false);
                  }}
                  onDurationChange={(e) => {
                    setALength(e.currentTarget.duration);
                  }}
                  onLoadedMetadata={onLoadedMetadata}
                  onTimeUpdate={(e) => {
                    setCTime(e.currentTarget.currentTime);
                    if (
                      e.currentTarget.duration === e.currentTarget.currentTime
                    ) {
                      next();
                    }
                  }}
                  onLoad={(e: any) => (e.target.currentTime = 0)}
                />
                <div style={{ fontSize: "20px", cursor: "pointer"}} onClick={() => {
                  isMinimise && navigate(
                    `/${localStorage.getItem("type")}/` + currentAudio?.slug || `/${localStorage.getItem("type")}/` + currentAudio?.id,
                    {
                      state: { audioId: currentAudio?.id },
                    }
                  );
                }}>
                  {/* {currentAudio?.name} */}
                  {currentAudio?.name != null && currentAudio.name.length > 40
                    ? currentAudio.name.slice(0, 40) + "..."
                    : currentAudio?.name + "..."}
                </div>
              </div>
            )}
          </div>
          <div className="column">
            <button
              className="backcolor"
              onClick={() => {
                setAudioInfoDialog();
              }}
            >
              <img
                alt="imginfo"
                src={imginfo}
                title="information"
                width="30px"
              />
            </button>
          </div>
          <div
            className="column"
            style={{ margin: "0 5px" }}
          >
            <button
              disabled={downloadTrue}
              style={{
                border: "none",
                background: "none",
                padding: 0,
                margin: 0
              }}
              id="download"
              title="Download"
              onClick={() => {
                setDownloadTrue(true)
                downloadAudio(currentAudio != null
                  ? currentAudio.audioPath != null
                    ? currentAudio.audioPath + "&download_attachment=true"
                    : currentAudio.pravachanPath + "&download_attachment=true"
                  : "no record found")
              }}>
              <img
                alt="imgdownload"
                src={imgdownload}
                title="download"
                width="30px"
              />
            </button>
          </div>
          <label
            onClick={() => {
              favaddremove();
            }}
            style={{ margin: "0 5px", cursor: "pointer" }}
          >
            <img
              src={isLiked ? Favadd : Favicon}
              alt="Favicon"
            />
          </label>
          <div className="column" style={{ margin: "0 5px" }}>
            <button
              className="backcolor"
              onClick={() => {
                repeataudio();
              }}
            >
              <img
                alt="imgrepeat"
                src={isRepeating ? imgrepeatOn : imgrepeatOff}
                title="repeat"
                width="30px"
              />
            </button>
          </div>

          <div className="column">
            <button
              className="backcolor"
              onClick={() => {
                prev();
                setDownloadTrue(false)
              }}
            >
              <img alt="imgback" src={imgback} title="prev" width="30px" />
            </button>
          </div>

          <div className="column">

            {playingAudio ? (
              <button
                className="backcolor"
                onClick={() => {
                  refAudio.current?.pause();
                }}
              >
                <img alt="imgPse" src={imgpause} title="pause" width="40px" />
              </button>
            ) : (
              <button
                className="backcolor"
                onClick={() => {
                  refAudio.current?.play();
                }}
              >
                <img alt="imgPse" src={imgplay} title="play" width="40px" />
              </button>
            )}
          </div>
          <div className="column">
            <button
              className="backcolor"
              onClick={() => {
                next();
                setDownloadTrue(false)
              }}
            >
              <img
                alt="imgforward"
                src={imgforward}
                title="next"
                width="30px"
              />
            </button>
          </div>

          <div
            className="column"
            style={{
              padding: "5px 15px 5px 15px",
              display: "block"
            }}
          >
            <span id="time">{formatCurrentTime(cTime)}</span>
          </div>
          <div
            className="column"
            style={{
              width: "30%",
              position: "relative"
            }}
          >
            <ProgressBar
              variant="white"
              color="orange"
              now={cTime}
              min={0}
              max={aLength}
              style={{
                height: "6px",
                backgroundColor: "#e48c02",
              }}
              onClick={(e: any) => {
                const rect = e.currentTarget.getBoundingClientRect();       // ✅ CHANGED
                const clickX = e.clientX - rect.left;                        // ✅ CHANGED
                const width = rect.width;                                   // ✅ CHANGED
                const newTime = (clickX / width) * aLength;                 // ✅ CHANGED
                if (refAudio.current) refAudio.current.currentTime = newTime;

                // var mouseX = e.clientX;
                // var barX = e.target.offsetLeft;
                // let distanceX = mouseX - barX;
                // let total = e.currentTarget.offsetWidth;
                // let timePerPixel = aLength / total;
                // let currentTime = distanceX * timePerPixel;
                // if (refAudio.current) refAudio.current.currentTime = currentTime;
              }}
            />
            <div
              style={{
                position: "absolute",                            // 🟠 NEW
                top: "-4px",                                     // 🟠 NEW
                left: `${(cTime / aLength) * 100}%`,             // 🟠 NEW
                transform: "translateX(-50%)",                   // 🟠 NEW
                width: "15px",                                   // 🟠 NEW
                height: "15px",                                  // 🟠 NEW
                borderRadius: "50%",                             // 🟠 NEW
                backgroundColor: "#fff",                         // 🟠 NEW
                border: "2px solid #e48c02",                     // 🟠 NEW
                zIndex: 2,                                       // 🟠 NEW
                transition: "left 0.1s linear",                  // 🟠 NEW
              }}
            ></div>
          </div>
          <div
            className="column"
            style={{
              paddingLeft: "15px",
              display: "block"
            }}
          >
            <span id="total-time">{formatLastMinuteAndSecond()}</span>
          </div>
          <div className="column" style={{
            width: "10%",
            margin: "0 0 0 40px",
            display: "flex"
          }}>
            <div
              onClick={toggleMute}>
              {isMuted ? (
                <img src={muteIcon} alt="" />
              ) : (
                <img src={volumeIcon} alt="" />
              )}
            </div>
            <input
              id='volume-control'
              type='range'
              min='0'
              max='1'
              step='0.01'
              value={volume}
              onChange={handleVolumeChange}
              style={{ height: 0, margin: "15px 0 0 10px" }}
              className="volume-slider"
            />
          </div>
          <div className="column"
            style={{ display: isMinimise ? "block" : "none" }}
          // style={{ display: isMin ? "block" : "none" }}

          >
            <button
              className="backcolor"
              // style={{display: isMinimise ? "block" : "none" }}
              onClick={() => {
                setIsMinismise(false);
                setMin(false)
                navigate(
                  `/${localStorage.getItem("type")}/` + currentAudio?.slug,
                  {
                    state: {
                      audioSlug: currentAudio?.slug,
                      audioId: currentAudio?.id
                    },
                  });
              }}
            >
              <img
                alt="imgmaximize"
                src={imgmaximize}
                title="maximize"
                width="30px"
                style={{ marginLeft: "10px" }}
              />
            </button>
          </div>

          <div
            className="column"
            style={{ display: isMinimise ? "block" : "none" }}
          // style={{ display: isMin ? "block" : "none" }}

          >
            <button
              className="backcolor"
              onClick={() => {
                setPlayingAudio(false);
                close();
              }}
            >
              <img alt="imgclose" src={imgclose} title="close" width="30px" />
            </button>
          </div>
        </div>
      ) : (
        ""
      )}
      <AudioInfoDialog showModal={audioinfoDialog} onCloses={closeInfoModel} />
    </div>
  );
};
export default AudioPlayer;
