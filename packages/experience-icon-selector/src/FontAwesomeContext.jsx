import React, { createContext, useContext } from 'react';
import PropTypes from 'prop-types';

const globalConfig = { kitId: null, iconSet: null };

export function configureFontAwesome({ kitId, iconSet } = {}) {
    if (kitId !== undefined) globalConfig.kitId = kitId;
    if (iconSet !== undefined) globalConfig.iconSet = iconSet;
}

const FontAwesomeContext = createContext(null);

export function FontAwesomeProvider({ kitId, iconSet, children }) {
    return (
        <FontAwesomeContext.Provider value={{ kitId, iconSet }}>
            {children}
        </FontAwesomeContext.Provider>
    );
}

FontAwesomeProvider.propTypes = {
    kitId: PropTypes.string,
    iconSet: PropTypes.oneOf(['regular', 'solid', 'light', 'thin', 'sharp', 'duotone', 'sharp-duotone']),
    children: PropTypes.node.isRequired
};

export function useFontAwesomeConfig() {
    const context = useContext(FontAwesomeContext);
    return {
        kitId: context?.kitId ?? globalConfig.kitId,
        iconSet: context?.iconSet ?? globalConfig.iconSet
    };
}
