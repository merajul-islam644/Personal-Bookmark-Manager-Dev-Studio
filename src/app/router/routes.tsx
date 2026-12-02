import { useEffect, useState } from "react";
import { RedirectIfAuthenticated, RequireAuth } from "./guards";
import { CallbackPage } from "../../features/auth/CallbackPage";
import { ErrorPage } from "../../features/auth/ErrorPage";
import { NotFoundPage } from "../../features/auth/NotFoundPage";
import { SignInScreen } from "../../features/sign-in/SignInScreen";
import { HomePage } from "../../features/site/HomePage";
import { ProductsPage } from "../../features/site/ProductsPage";
import { ProductPage } from "../../features/site/ProductPage";
import { EditorPage } from "../../features/editor/EditorPage";
import { ProductFormPage } from "../../features/editor/ProductFormPage";
import { HomeTextPage } from "../../features/editor/HomeTextPage";
import { RequestsPage } from "../../features/editor/RequestsPage";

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
    return (
      <RedirectIfAuthenticated onNavigate={navigate}>
        <SignInScreen onNavigate={navigate} />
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

  if (path === "/editor") {
    return (
      <RequireAuth currentPath={path} onNavigate={navigate}>
        <EditorPage onNavigate={navigate} />
      </RequireAuth>
    );
  }

  if (path === "/editor/home") {
    return (
      <RequireAuth currentPath={path} onNavigate={navigate}>
        <HomeTextPage onNavigate={navigate} />
      </RequireAuth>
    );
  }

  if (path === "/editor/requests") {
    return (
      <RequireAuth currentPath={path} onNavigate={navigate}>
        <RequestsPage onNavigate={navigate} />
      </RequireAuth>
    );
  }

  const editorProductMatch = path.match(/^\/editor\/products\/([^/]+)$/);
  if (editorProductMatch) {
    return (
      <RequireAuth currentPath={path} onNavigate={navigate}>
        <ProductFormPage itemId={decodeURIComponent(editorProductMatch[1])} onNavigate={navigate} />
      </RequireAuth>
    );
  }

  return <NotFoundPage onNavigate={navigate} />;
}
