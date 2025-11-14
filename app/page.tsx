import Header from "./_components/header";
import SearchInput from "./_components/ui/search-input";

const Home = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="px-5">
        <SearchInput />
      </div>
    </div>
  );
};

export default Home;
