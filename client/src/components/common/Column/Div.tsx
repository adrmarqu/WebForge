interface DivProps
{
    children: React.ReactNode;
    variant?: string;
}

export function Column({children, variant = ""}: DivProps)
{
    return (
        <div className={`flex v ${variant}`}>
            {children}
        </div>
    );
}

export function Row({children, variant = ""}: DivProps)
{
    return (
        <div className={`flex h ${variant}`}>
            {children}
        </div>
    );
}