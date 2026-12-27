"use client";

import { useEffect, useState } from "react";

import { PostModal } from "@/components/modal/post-modal";
import { PostGrid } from "@/components/posts/post-grids";
import {
  ContentTabs,
  type ContentTab,
} from "@/components/profile/content-tabs";
import { Highlights } from "@/components/profile/highlight";
import { HomeAchievementsGrid } from "@/components/profile/home-achievements-grid";
import { HomeCertificatesGrid } from "@/components/profile/home-certificates-grid";
import { HomeSkillsGrid } from "@/components/profile/home-skills-grid";
import { ProfileHeader } from "@/components/profile/profile-header";
import { getAssetPath } from "@/lib/utils";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ContentTab>("projects");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  // Back and Forward close and reopen the project, whose address is /post/<id>.
  useEffect(() => {
    const handlePopState = () => {
      const match = window.location.pathname.match(/\/post\/([^/]+)/);
      setSelectedProjectId(match?.[1] ?? null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openProject = (id: string) => {
    setSelectedProjectId(id);
    window.history.pushState(null, "", getAssetPath(`/post/${id}`));
  };

  const closeProject = () => {
    setSelectedProjectId(null);
    window.history.pushState(null, "", getAssetPath("/"));
  };

  return (
    <>
      <ProfileHeader />
      <Highlights />
      <ContentTabs activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === "projects" && <PostGrid onSelectProject={openProject} />}
      {activeTab === "skills" && <HomeSkillsGrid />}
      {activeTab === "education" && <HomeCertificatesGrid />}
      {activeTab === "achievements" && <HomeAchievementsGrid />}

      {selectedProjectId && (
        <PostModal id={selectedProjectId} onClose={closeProject} />
      )}
    </>
  );
}
