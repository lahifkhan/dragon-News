import { useEffect, useState } from "react";
import { useParams } from "react-router";
import useFetchNewsData from "../Hooks/useFetchNewsData";
import NewsCard from "../Components/NewsCard";

const CategoriesNews = () => {
  const { id } = useParams();
  const { data, loading, error } = useFetchNewsData();
  const [categoryData, setCategoryData] = useState([]);
  const [catLoading, setCatLoading] = useState(true);

  useEffect(() => {
    if (!data || data.length === 0) return;

    setCatLoading(true);
    setTimeout(() => {
      // simulate short loading when switching categories
      if (id == 0) {
        setCategoryData(data);
      } else if (id == 1) {
        setCategoryData(data.filter((dt) => dt.others.is_trending === true));
      } else {
        setCategoryData(data.filter((dt) => dt.category_id == id));
      }
      setCatLoading(false);
    }, 500);
  }, [id, data]);

  if (loading || catLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1 className="font-bold text-xl">Dragon News home</h1>
      <p>Category ID {id}</p>
      <div className="flex flex-col gap-4 mt-8">
        {categoryData.map((news, i) => (
          <NewsCard key={i} news={news}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default CategoriesNews;
