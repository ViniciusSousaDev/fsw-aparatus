import { Input } from "./input";
import { Button } from "./button";
import { SearchIcon } from "lucide-react";

const SearchInput = () => {
  return (
    <div>
      <Input
        type="text"
        placeholder="Pesquise serviços ou barbearias"
        className="border-border rounded-full"
      />
      <Button variant="default" size="icon" className="rounded-full">
        <SearchIcon />
      </Button>
    </div>
  );
};

export default SearchInput;
