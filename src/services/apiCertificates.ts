import supabase from "./supabase";

export async function getCertificates() {
  let { data, error } = await supabase.from("certificates").select("*");

  if (error) throw new Error("Certificates could not be loaded");

  return data;
}
