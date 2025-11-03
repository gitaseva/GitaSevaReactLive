import { useNavigate } from "react-router-dom";

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <div className="not-found-container"
            style={{
                textAlign: "center",
                backgroundColor: "#f9fafb",
                height: "100vh"
            }}>
            
            <div className="content" style={{ paddingTop: "80px" }}>
                <h1 style={{ fontSize: "100px", margin: "0", color: "#111827" }}>404</h1>
                <h2 style={{ fontSize: "30px", color: "#374151" }}>Not Found</h2>
                <p style={{ color: "#4b5563", marginBottom: "20px" }}>The page you are looking for does not exist.</p>
                <button style={{
                    backgroundColor: "#3b82f6",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    fontSize: "16px",
                    borderRadius: "6px",
                    cursor: "pointer",
                }} onClick={() => navigate('/')}>Go back home</button>
            </div>
        </div>
    );
}
export default NotFound;