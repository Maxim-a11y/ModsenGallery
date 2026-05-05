import { Component, type ErrorInfo, type ReactNode } from "react";
import styles from "./ErrorBoundary.module.css";
import Button from "../Button/Button";
import NotFoundBg from "../../assets/img/not-found-bg.png";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className={styles.error}>
            <div className="container">
              <h1 className={styles.title}>Something went wrong</h1>
              <p className={styles.text}>
                Unexpected error. Please try refreshing the page.
              </p>
              <div className={styles.button}>
                <Button content="Back to main page" path="/Images" />
              </div>
              <img className={styles.img} src={NotFoundBg} alt="" />
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
