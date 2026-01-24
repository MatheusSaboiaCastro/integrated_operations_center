import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocations } from "@/hooks/useLocations";

interface SelectFilterProps {
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
}

export function SelectFilter({
  value,
  onValueChange,
  placeholder = "Selecione uma localização",
}: SelectFilterProps) {
  const { locationList, isLoading, error } = useLocations();

  if (isLoading) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-base font-medium text-black dark:text-zinc-50">
          Filtro:
        </span>
        <Select disabled>
          <SelectTrigger className="bg-white dark:bg-black text-base h-10">
            <SelectValue placeholder="Carregando..." />
          </SelectTrigger>
        </Select>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-base font-medium text-black dark:text-zinc-50">
          Filtro:
        </span>
        <Select disabled>
          <SelectTrigger className="bg-white dark:bg-black text-base h-10">
            <SelectValue placeholder="Erro ao carregar localizações" />
          </SelectTrigger>
        </Select>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-base font-medium text-black dark:text-zinc-50">
        Filtro:
      </span>
      <Select value={value} onValueChange={onValueChange} defaultValue="todos">
        <SelectTrigger className="bg-white dark:bg-black text-base h-10">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent position="popper" align="start" className="bg-white dark:bg-black text-base">
          <SelectItem value="todos">Todos</SelectItem>
          {locationList?.map((location) => (
            <SelectItem key={location.id} value={location.id}>
              {location.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
