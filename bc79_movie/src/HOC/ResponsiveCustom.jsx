    import { useMediaQuery } from "react-responsive"

export const CheckMobilePhone = ({ children }) => {
    const isMobile = useMediaQuery({
        minWidth: "0px",
        maxWidth: "400px",
    })

    return isMobile ? children : null;
}

export const CheckTablet = ({ children }) => {
    const isTablet = useMediaQuery({
        minWidth: "401px",
        maxWidth: "1024px",
    })
    return isTablet ? children : null;
}

export const CheckDesktop = ({ children }) => {
    const isDesktop = useMediaQuery({
        minWidth: "1025px",
    })
    return isDesktop ? children : null;
}