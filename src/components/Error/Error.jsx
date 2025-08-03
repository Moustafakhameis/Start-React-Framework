import { Link } from "react-router-dom";
import errorCSS from "./error.module.css";

export default function NotFound404() {
  return (
    <div className={errorCSS.page}>
      <div className={errorCSS.c}>
        <div className={errorCSS._404}>404</div>
        <div className={errorCSS.hrShort}></div>
        <div className={errorCSS.hrTall}></div>
        <div className={errorCSS._1}>THE PAGE</div>
        <div className={errorCSS._2}>WAS NOT FOUND</div>
        <Link className={errorCSS.btn} to={"/home"}>
        <i class="fa-solid fa-house-user fa-beat-fade mb-2 me-1"></i>  BACK TO HOME <i class="fa-solid fa-house-user fa-beat-fade mb-2 ms-1"></i>
        </Link>
      </div>
    </div>
  );
}
