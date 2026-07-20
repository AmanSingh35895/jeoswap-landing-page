import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/products",
    "/products/bldc-fan",
    "/products/home-inverter",
    "/products/e-rickshaw-battery",
    "/products/two-wheeler-battery",
    "/store",
    "/dealers",
    "/about",
    "/contact",
    "/early-access",
    "/legal",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") || route === "/store" ? 0.9 : 0.8,
  }));
}
