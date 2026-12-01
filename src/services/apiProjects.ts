import supabase from "./supabase";

export async function getProjects() {
  const { data, error } = await supabase.from("projects").select("*");
  if (error) {
    console.log(error);
    throw Error("Projects could not be loaded");
  }
  return data;
}
