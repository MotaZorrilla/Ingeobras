export default function AppLogoIcon({
    className = '',
}: {
    className?: string;
}) {
    return (
        <img
            src="/assets/img/Ingeobras_logo.png"
            alt="INGEOBRAS"
            className={`h-10 w-auto object-contain ${className}`}
        />
    );
}
