type PaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

const Pagination = ({
                        page,
                        totalPages,
                        onPageChange,
                    }: PaginationProps) => {
    const handlePrevious = () => {
        if (page > 0) {
            onPageChange(page - 1);
        }
    };

    const handleNext = () => {
        if (page + 1 < totalPages) {
            onPageChange(page + 1);
        }
    };

    return (
        <div className="mt-6 flex items-center justify-center gap-4">
            <button
                onClick={handlePrevious}
                disabled={page === 0}
                className="
                    rounded-xl
                    border
                    border-gray-300
                    bg-white
                    px-4
                    py-2
                    text-sm
                    font-medium
                    shadow-sm
                    transition-all
                    hover:bg-gray-100
                    active:scale-95
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                "
            >
                Previous
            </button>

            <div
                className="
                    rounded-xl
                    bg-gray-100
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-gray-700
                    shadow-sm
                "
            >
                Page {page + 1} / {totalPages}
            </div>

            <button
                onClick={handleNext}
                disabled={page + 1 >= totalPages || page === 0}
                className="
                    rounded-xl
                    bg-black
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-white
                    shadow-sm
                    transition-all
                    hover:bg-gray-800
                    active:scale-95
                    disabled:cursor-not-allowed
                    disabled:bg-gray-400
                "
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;