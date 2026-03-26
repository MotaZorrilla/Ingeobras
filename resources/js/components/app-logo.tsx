import AppLogoIcon from './app-logo-icon';

export default function AppLogo() {
    return (
        <div className="flex w-full items-center justify-center px-4 py-3">
            <div className="rounded-xl border-2 border-blue-600 bg-white p-3 shadow-lg">
                <AppLogoIcon className="h-12" />
            </div>
        </div>
    );
}
