import homeCSS from "./home.module.css";
import avatar from "../../assets/images/avataaars.svg";

export default function Home() {
  return (
    <>
      <div
        className={
          "d-flex justify-content-center align-items-center text-center vh-100" +
          " " +
          homeCSS.home
        }
      >
        <div className="mb-3 w-50">
          <img
            src={avatar}
            alt="Avatar"
            className={"img-fluid" + " " + homeCSS.avatar}
          />
        </div>
        <div className="text-center pt-4 text-light">
          <h1 className="text-uppercase mb-2 fw-bold">start Framework</h1>
          <div className="d-flex justify-content-center align-items-center mb-2">
            <div className={homeCSS.lineLeft + " me-3"}></div>
            <i class="fa-solid fa-star"></i>
            <div className={homeCSS.lineRight + " ms-3"}></div>
          </div>
        </div>
        <div>
          <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </>
  );
}
