type Props = {
    children: React.ReactNode;
};

export default function ItemsRow({
                                     children
                                 }: Props) {
    return (
        <div className="grid grid-cols-5 gap-2">
            {children}
        </div>
    );
}