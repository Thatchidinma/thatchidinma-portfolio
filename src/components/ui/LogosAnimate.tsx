import HTMLIcon from "../icons/Html";
import CSSIcon from "../icons/CSSIcon";
import JavascriptIcon from "../icons/JavascriptIcon";
import ReactIcon from "../icons/ReactIcon";
import TypescriptIcon from "../icons/TypescriptIcon";

const LogosAnimate = () => {
  return (
    <>
      <HTMLIcon className="cursor-pointer animate-bounce absolute bottom-32 right-32 opacity-20 hover:opacity-100 hover:grayscale-0 z-50 dark:hover:opacity-100 dark:hover:grayscale-0" />
      <CSSIcon className="cursor-pointer  animate-bounce absolute top-20 right-5 md:bottom-32 md:left-32 opacity-25 hover:opacity-100 hover:grayscale-0 z-50 dark:hover:opacity-100 dark:hover:grayscale-0" />
      <JavascriptIcon className="cursor-pointer animate-bounce absolute top-32 right-72 opacity-20 hover:opacity-100 hover:grayscale-0 dark:hover:opacity-100 dark:hover:grayscale-0 z-50" />
      <ReactIcon className="cursor-pointer animate-slow-spin absolute top-72 left-72 opacity-25 hover:opacity-100 hover:grayscale-0 dark:hover:opacity-100 dark:hover:grayscale-0 z-50" />
      <TypescriptIcon className="cursor-pointer animate-bounce absolute right-3/5 top-10/12 opacity-25 hover:opacity-100 hover:grayscale-0 dark:hover:opacity-100 dark:hover:grayscale-0 z-50" />
    </>
  );
};

export default LogosAnimate;
