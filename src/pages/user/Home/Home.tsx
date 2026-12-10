import { useEffect } from "react";
import { useAppDispatch } from "../../../hooks/useRedux";
import { getProductThunk } from "../../../store/slice/user/product.slice";

import HomeBanner from "../../../components/Home/HomeBanner/HomeBanner";
import HomeCategories from "../../../components/Home/HomeCatagories/HomeCategories";
import HomeFeatured from "../../../components/Home/HomeFeatured/HomeFeatured";
import NewFurniture from "../../../components/Home/NewFurniture/NewFurniture";
import MostPopularFurniture from "../../../components/Home/MostPopularFurniture/MostPopularFurniture";
import RentalBenefits from "../../../components/Home/RentalBenefits/RentalBenifits";
import RentalWork from "../../../components/Home/RentalWork/RentalWork";
import Testimonials from "../../../components/Home/Testimonial/Testimoninal";
import HomeCTA from "../../../components/Home/HomeCTA/homeCTA";

const Home = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getProductThunk());
  }, [dispatch]);

  return (
    <div className="w-full bg-[#FFF9FA]">
      <HomeBanner />
      <HomeCategories />
      <HomeFeatured />
      <NewFurniture />
      <MostPopularFurniture />
      <RentalBenefits />
      <RentalWork />
      <Testimonials />
      <HomeCTA />
    </div>
  );
};

export default Home;