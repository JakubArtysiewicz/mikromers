const ItemsGrid = ({
                       items = [],
                       hasMore,
                       observerRef,
                       loading,
                       emptyText = "Brak przedmiotów",
                       renderItem
                   }) => {
    return (
        <div className="space-y-4">

            {/* GRID */}
            <div className="
                grid
                grid-cols-2
                gap-2
                md:grid-cols-3
                lg:grid-cols-5
            ">
                {items.map((item) => (
                    <div key={item.id}>
                        {renderItem ? renderItem(item) : null}
                    </div>
                ))}
            </div>

            {/* OBSERVER TARGET */}
            {hasMore && (
                <div ref={observerRef} className="h-10" />
            )}

            {/* LOADING */}
            {loading && (
                <div className="text-center text-sm text-slate-500">
                    Ładowanie...
                </div>
            )}

            {/* EMPTY */}
            {!loading && items.length === 0 && (
                <div className="text-center text-sm text-slate-500">
                    {emptyText}
                </div>
            )}

        </div>
    );
};

export default ItemsGrid;