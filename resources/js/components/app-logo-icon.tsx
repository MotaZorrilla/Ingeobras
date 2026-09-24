import { getAsset } from '@/lib/utils';

export default function AppLogoIcon({
    className = '',
}: {
    className?: string;
}) {
    return (
        <img
            src={getAsset('assets/img/Ingeobras_logo.png')}
            alt="INGEOBRAS"
            className={`h-10 w-auto object-contain ${className}`}
        />
    );
}
