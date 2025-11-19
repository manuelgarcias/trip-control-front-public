export function useCommons() {

    function getTenancyDataByDomain() /*: Promise<ITenancyData>*/ {
        const apiPort = import.meta.env.VITE_API_PORT as string;
        const { protocol, hostname, port } = window.location;
        const hostnameArray = hostname.split('.');
        const subdomain = hostnameArray[1] ?? '';
        const domain = hostnameArray[2] ?? '';
        return({ protocol, subdomain, domain, apiPort, port });
    }

    function setFavicon (url: string): void {
        let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.head.appendChild(link);
        }
        link.href = url;
    };

    return {
        getTenancyDataByDomain,
        setFavicon
    }
}