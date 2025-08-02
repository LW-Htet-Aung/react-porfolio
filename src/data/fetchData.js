import { supabaseClient } from "../utils/superbase";

export const fetchAbout = async () => {
  const { data, error } = await supabaseClient
    .from("about")
    .select("*")
    .single();
  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const fetchProjects = async () => {
  const { data, error } = await supabaseClient.from("projects").select(`
    *,
    project_techstacks (
    techstacks( *) 
    )
  `);
  if (error) {
    throw new Error(error.message);
  }
  const transformed = data.map((project) => ({
    ...project,
    techstacks: project.project_techstacks.map((pt) => pt.techstacks),
  }));

  return transformed;
};

export const fetchReferenceProjects = async () => {
  const { data, error } = await supabaseClient.from("reference_projects")
    .select(`
    *,
    reference_project_techstacks (
    techstacks( *) 
    )
  `);
  if (error) {
    throw new Error(error.message);
  }
  const transformed = data.map((project) => ({
    ...project,
    techstacks: project.reference_project_techstacks.map((pt) => pt.techstacks),
  }));

  return transformed;
};
export const fetchAbilities = async () => {
  const { data, error } = await supabaseClient.from("abilities").select("*");
  if (error) {
    throw new Error(error.message);
  }
  return data;
};
export const fetchExperiences = async () => {
  const { data, error } = await supabaseClient.from("experiences").select("*");
  if (error) {
    throw new Error(error.message);
  }
  return data;
};

export const fetchSocialLinks = async () => {
  const { data, error } = await supabaseClient.from("social_links").select("*");
  if (error) {
    throw new Error(error.message);
  }
  // return data;
  return [];
};
