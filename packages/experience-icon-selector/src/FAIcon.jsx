import React from 'react';
import PropTypes from 'prop-types';

function FAIcon({ name, prefix = 'fa-regular', style, className }) {
    return (
        <i
            className={`${prefix} fa-${name}${className ? ` ${className}` : ''}`}
            style={style}
            aria-hidden="true"
        />
    );
}

FAIcon.propTypes = {
    name: PropTypes.string.isRequired,
    prefix: PropTypes.string,
    style: PropTypes.object,
    className: PropTypes.string
};

export default FAIcon;
