function Title({ primary, secondary }) {
    return (
        <div className="mb-4 list-item text-2xl">
            <h1 className="text-white">{primary}</h1>
            <p className="text-sm">{secondary}</p>
        </div>
    );
};

export default Title;