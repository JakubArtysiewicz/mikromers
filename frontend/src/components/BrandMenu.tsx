import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BrandDropdown from "./BrandDropdown";

type Brand = {
    id: number;
    name: string;
};

type Props = {
    selected: number[];
    setSelected: (ids: number[]) => void;
};

export default function BrandMenu({
                                      selected,
                                      setSelected
                                  }: Props) {

    const [data, setData] =
        useState<Brand[]>([]);

    const navigate =
        useNavigate();

    useEffect(() => {

        const fetchBrands = async () => {

            try {

                const res = await fetch(
                    "/api/brand/brand-menu"
                );

                const json =
                    await res.json();

                setData(json);

            } catch (err) {

                console.error(err);
            }
        };

        fetchBrands();

    }, []);

    const handleApply = () => {

        const query =
            new URLSearchParams();

        selected.forEach(id => {
            query.append(
                "brandId",
                String(id)
            );
        });

        navigate(
            `/items?${query.toString()}`
        );
    };

    return (
        <div className="flex items-center gap-2">

            <BrandDropdown
                brands={data}
                selected={selected}
                setSelected={setSelected}
            />

            <button
                onClick={handleApply}
                className="
                    rounded-xl
                    bg-black
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-white
                    hover:opacity-90
                "
            >
                Apply
            </button>

        </div>
    );
}