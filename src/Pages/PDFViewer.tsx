import { useLocation, useNavigate } from 'react-router-dom';
// import CloseIcon from "../Images/close-C.png"
import CloseIcon from "../Images/close.svg"

const PDFViewer = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const state = location.state as any;

    return (
        <>
            <div style={{ position: "absolute", color: "white", right: "130px", top: "17px" }} onClick={() => navigate(-1)}>
                <img src={CloseIcon} alt="" />
            </div>
            <iframe
                id="TEST"
                allowFullScreen
                src={state?.magzineDetail}
                style={{ width: "100%", height: "900px", pointerEvents: "auto" }}
            />
        </>
    );
};
export default PDFViewer;