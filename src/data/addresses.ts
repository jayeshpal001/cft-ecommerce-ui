export interface AddressItem {
  id: number;
  label: string;
  tag?: string;
  address: string;
  isSelected: boolean;
}

export const addresses: AddressItem[] = [
  {
    id: 1,
    label: "Home",
    tag: "Default",
    address: "925 S Chugach St #APT 10, Alaska 99645",
    isSelected: true,
  },
  {
    id: 2,
    label: "Office",
    address: "2438 6th Ave, Ketchikan, Alaska 99901",
    isSelected: false,
  },
  {
    id: 3,
    label: "Apartment",
    address: "2551 Vista Dr #B301, Juneau, Alaska 99801",
    isSelected: false,
  },
  {
    id: 4,
    label: "Parent’s House",
    address: "4821 Ridge Top Cir, Anchorage, Alaska 99508",
    isSelected: false,
  },
];
