import { createClient } from "@/utils/supabase/client";

const Filter = async () => {
  const supabase = createClient();

  const { data: movies, error } = await supabase
    .from("movies")
    .select("id, name");

  if (error) {
    console.error(error.message);
    return null;
  }

  movies.forEach((movie) => {
    console.log(movie.name);
  });
}
 
export default Filter;