import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useFontAwesomeConfig } from './FontAwesomeContext';

function FAIcon({ name, iconSet: iconSetProp, kitId: kitIdProp, style, className }) {
    const { kitId: kitIdContext, iconSet: iconSetContext } = useFontAwesomeConfig();
    const kitId = kitIdProp ?? kitIdContext;
    const iconSet = iconSetProp ?? iconSetContext ?? 'regular';

    useEffect(() => {
        //Generate a unique script ID based on the kitId(if provided)
        const scriptId = `experience-icon-selector-fa-script${kitId ? `-${kitId}` : ''}`;
        if (!document.getElementById(scriptId)) {
            const script = document.createElement('script');
            script.id = scriptId;
            //Include a kit if provided, otherwise default to the free icons
            script.src = kitId
                ? `https://kit.fontawesome.com/${encodeURIComponent(kitId)}.js`
                : 'https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.2.0/js/fontawesome.min.js';
            script.crossOrigin = 'anonymous';
            document.head.appendChild(script);
        }
    }, [kitId]);

    return (
        <i
            className={`fa-${iconSet} fa-${name}${className ? ` ${className}` : ''}`}
            style={style}
            aria-hidden="true"
        />
    );
}

FAIcon.propTypes = {
    name: PropTypes.string.isRequired,
    iconSet: PropTypes.oneOf(['regular', 'solid', 'light', 'thin', 'sharp', 'duotone', 'sharp-duotone']),
    kitId: PropTypes.string,
    style: PropTypes.object,
    className: PropTypes.string
};

export default FAIcon;
