import {Link} from "react-router-dom";

type Item = {
    id: number;
    title: string;
    description: string;
    price: number;
    mainImageUrl: string | null;
    itemCondition: string;
    categoryId: number;
};

type Props = {
    item: Item;
};

export default function ItemCard({
                                     item
                                 }: Props) {

    const image =
        item.mainImageUrl ||
        "https://placehold.co/300x300?text=No+Image";

    return (
        <Link
            to={`/items/${item.id}`}
            className="
                group
                overflow-hidden
                rounded-lg
                border
                bg-white
            "
        >

            <div className="aspect-square overflow-hidden bg-slate-100">

                <img
                    src={image}
                    alt={item.title}
                    className="
                        h-full w-full
                        object-cover
                    "
                />

            </div>

            <div className="space-y-1 p-2">

                <div className="text-[10px] text-slate-500">
                    {item.itemCondition}
                </div>

                <h3 className="line-clamp-2 text-[11px] font-medium">
                    {item.title}
                </h3>

                <div className="text-sm font-bold">
                    {item.price} zł
                </div>

            </div>

        </Link>
    );
}