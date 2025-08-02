import { useQueries, useQuery } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  fetchProjects,
  fetchAbilities,
  fetchReferenceProjects,
  fetchExperiences,
  fetchAbout,
  fetchSocialLinks,
} from "../data/fetchData";
import Loader from "../components/Loader";

const AppContext = createContext();
const AppContextProvider = ({ children }) => {
  const queries = useMemo(
    () => [
      {
        queryKey: ["projects"],
        queryFn: fetchProjects,
        staleTime: 1000 * 60 * 10,
      },
      {
        queryKey: ["skills"],
        queryFn: fetchAbilities,
        staleTime: 1000 * 60 * 10,
      },
      {
        queryKey: ["reference"],
        queryFn: fetchReferenceProjects,
        staleTime: 1000 * 60 * 10,
      },
      {
        queryKey: ["experience"],
        queryFn: fetchExperiences,
        staleTime: 1000 * 60 * 10,
      },
      { queryKey: ["about"], queryFn: fetchAbout, staleTime: 1000 * 60 * 10 },
      {
        queryKey: ["social_links"],
        queryFn: fetchSocialLinks,
        staleTime: 1000 * 60 * 10,
      },
    ],
    []
  );
  const results = useQueries({
    queries,
  });
  const [
    projectQuery,
    ablilitiesQuery,
    referenceProjectQuery,
    experienceQuery,
    aboutQuery,
    socialLinksQuery,
  ] = results;
  const contextValue = useMemo(
    () => ({
      projects: projectQuery?.data ?? [],
      projectsError: projectQuery?.isError ?? falase,
      abilities: ablilitiesQuery?.data ?? [],
      abilitiesError: ablilitiesQuery?.isError ?? false,
      referenceProjects: referenceProjectQuery?.data ?? [],
      referenceProjectsError: referenceProjectQuery ?? false,
      experiences: experienceQuery?.data ?? [],
      about: aboutQuery?.data ?? null,
      socialLinks: socialLinksQuery?.data ?? [],
    }),
    [
      projectQuery?.data,
      ablilitiesQuery?.data,
      referenceProjectQuery?.data,
      experienceQuery?.data,
      aboutQuery?.data,
      socialLinksQuery?.data,
    ]
  );
  const isLoading = results.some((q) => q.isLoading);
  const isError = results.some((q) => q.isError);

  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    let timer;

    if (!isLoading) {
      timer = setTimeout(() => setShowLoader(false), 1000);
    }

    return () => clearTimeout(timer);
  }, [isLoading]);

  if (isLoading || showLoader) {
    return <Loader />;
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center w-screen h-screen text-red-500">
        Error loading data. Please check your connection.
      </div>
    );
  }
  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);

export default AppContextProvider;
