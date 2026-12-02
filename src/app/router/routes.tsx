import { useEffect, useState } from "react";
import { RedirectIfAuthenticated } from "./guards";
import { CallbackPage } from "../../features/auth/CallbackPage";
import { ErrorPage } from "../../features/auth/ErrorPage";
import { LoginPage } from "../../features/auth/LoginPage";
import { NotFoundPage } from "../../features/auth/NotFoundPage";
import { HomePage } from "../../features/site/HomePage";
import { ProductsPage } from "../../features/site/ProductsPage";
import { ProductPage } from "../../features/site/ProductPage";

export function AppRouter() {
  const [path, setPath] = useState(() => window.location.pathname);
  const [search, setSearch] = useState(() => window.location.search);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname);
      setSearch(window.location.search);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function navigate(nextPath: string) {
    const [nextPathname = "/", queryString = ""] = nextPath.split("?");
    window.history.pushState({}, "", nextPath);
    setPath(nextPathname);
    setSearch(queryString ? `?${queryString}` : "");
    window.scrollTo({ top: 0 });
  }

  if (path === "/login/callback") {
    return <CallbackPage onNavigate={navigate} />;
  }

  if (path === "/login" || path === "/editor/sign-in") {
    const returnTo = new URLSearchParams(search).get("returnTo") || "/editor";
    return (
      <RedirectIfAuthenticated onNavigate={navigate}>
        <LoginPage returnTo={returnTo} />
      </RedirectIfAuthenticated>
    );
  }

  if (path === "/error") {
    return <ErrorPage />;
  }

  if (path === "/") {
    return <HomePage onNavigate={navigate} />;
  }

  if (path === "/products") {
    return <ProductsPage onNavigate={navigate} />;
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    return <ProductPage itemId={decodeURIComponent(productMatch[1])} onNavigate={navigate} />;
  }

  return <NotFoundPage onNavigate={navigate} />;
}
