import {MainLayout} from "../layouts/MainLayout.tsx";
import Pagination from "../components/Pagination.tsx";
import {useState} from "react";
import CategoryMenu from "../components/CategoryMenu.tsx";
import ItemCard from "../components/ItemCard.tsx";
import ItemsRow from "../components/ItemsRow.tsx";
import MainItemsView from "../components/MainItemsView.tsx";

export function TestPage() {
    const [page, setPage] = useState(0);
    return (
        <MainLayout>
            <CategoryMenu/>
            <div>
                <h1 className="text-3xl font-bold">
                    Test Playground
                </h1>
                <MainItemsView>


                </MainItemsView>

                {/*<ItemsRow>*/}
                {/*    <ItemCard*/}
                {/*        item={{*/}
                {/*            id: 5,*/}
                {/*            title: "Kurtka super army of me",*/}
                {/*            description: "Kurtka super army of me",*/}
                {/*            price: 123,*/}
                {/*            imagesUrl: [*/}
                {/*                "https://picsum.photos/600"*/}
                {/*            ],*/}
                {/*            itemCondition: "NEW",*/}
                {/*            category: {*/}
                {/*                id: 1111,*/}
                {/*                name: "Kurtki",*/}
                {/*                parentId: 111,*/}
                {/*                childrenId: [11111]*/}
                {/*            }*/}
                {/*        }}*/}
                {/*    />*/}
                {/*</ItemsRow>*/}
            </div>
        </MainLayout>
    );
}