import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/clinic-data";
import { departments } from "@/lib/menu";
import { procedures } from "@/lib/procedures";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/about", "/treatments", "/reservation", "/events", "/location", "/privacy"];
  const detailPaths = ["facelift", "ulthera", "ulfit", ...procedures.map((p) => p.slug)].map(
    (slug) => `/treatments/${slug}`,
  );
  const departmentPaths = departments.map((d) => `/departments/${d.slug}`);

  return [...staticPaths, ...departmentPaths, ...detailPaths].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/events" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/departments") ? 0.8 : 0.7,
  }));
}
