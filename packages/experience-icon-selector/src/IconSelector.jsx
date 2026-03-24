import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { icons, Icon } from '@ellucian/ds-icons/lib';
import { Popper, TextField, Tooltip, FormControl, FormControlLabel, RadioGroup, Radio, makeStyles } from '@ellucian/react-design-system/core';
import FA_FREE_ICONS from './fa-icons.free';
import FAIcon from './FAIcon';

// Filter FA_FREE_ICONS to only fa-solid prefix, as it appears to be the most inclusive of icons available in the free sets.
// If I can find a better source of metadata for the icons across the sets, I will update this for improved filtering based on the set configured.
const faSolidIcons = FA_FREE_ICONS
    .filter(icon => icon.prefix === 'fa-solid')
    .map(icon => ({ name: icon.name, label: icon.label, search: icon.search }));



const useStyles = makeStyles()({
    triggerButton: {
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 4,
        borderRadius: 4,
        border: '1px solid #ccc',
        background: 'transparent',
        '&:hover': {
            backgroundColor: 'rgba(0,0,0,0.04)'
        }
    },
    popperContent: {
        width: 320,
        maxHeight: 400,
        display: 'flex',
        flexDirection: 'column'
    },
    radioRow: {
        padding: '8px 8px 0 8px',
        display: 'flex',
        justifyContent: 'center'
    },
    searchField: {
        padding: '8px 8px 0 8px'
    },
    iconGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 4,
        padding: 8,
        overflowY: 'auto',
        flex: 1
    },
    iconCell: {
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 6,
        borderRadius: 4,
        '&:hover': {
            backgroundColor: 'rgba(0,0,0,0.08)'
        }
    },
    iconCellSelected: {
        backgroundColor: 'rgba(0,0,255,0.1)',
        border: '1px solid blue'
    }
});

function IconSelector({ value, iconType: iconTypeProp = 'ds', onChange }) {
    const { classes } = useStyles();
    const [anchorEl, setAnchorEl] = useState(null);
    const [filter, setFilter] = useState('');
    const [iconType, setIconType] = useState(iconTypeProp);

    const filteredDsIcons = useMemo(() => {
        if (!filter) return icons;
        const lower = filter.toLowerCase();
        return icons.filter(name => name.toLowerCase().includes(lower));
    }, [filter]);

    const filteredFaIcons = useMemo(() => {
        if (!filter) return faSolidIcons;
        const lower = filter.toLowerCase();
        return faSolidIcons.filter(icon =>
            icon.name.toLowerCase().includes(lower) ||
            icon.label.toLowerCase().includes(lower) ||
            icon.search.some(term => term.toLowerCase().includes(lower))
        );
    }, [filter]);

    const handleOpen = (event) => {
        setAnchorEl(event.currentTarget);
        setIconType(iconTypeProp);
    };

    const handleClose = () => {
        setAnchorEl(null);
        setFilter('');
    };

    const handleSelect = (iconName) => {
        onChange(iconName, iconType);
        handleClose();
    };

    const renderTriggerIcon = () => {
        if (iconTypeProp === 'fa' && value) {
            return <FAIcon name={value} style={{ color: 'blue' }} />;
        }
        return <Icon name={value || 'apps'} style={{ color: 'blue' }} />;
    };

    return (
        <>
            <Tooltip title={value || 'Select icon'}>
                <button
                    type="button"
                    className={classes.triggerButton}
                    onClick={handleOpen}
                    aria-label="Select icon"
                >
                    {renderTriggerIcon()}
                </button>
            </Tooltip>
            <Popper
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                placement="bottom-start"
                onClickAway={handleClose}
            >
                <div className={classes.popperContent}>
                    <div className={classes.radioRow}>
                        <FormControl>
                            <RadioGroup
                                row
                                value={iconType}
                                onChange={(e) => { setIconType(e.target.value); setFilter(''); }}
                            >
                                <FormControlLabel value="ds" control={<Radio />} label="Ellucian" />
                                <FormControlLabel value="fa" control={<Radio />} label="Font Awesome" />
                            </RadioGroup>
                        </FormControl>
                    </div>
                    <div className={classes.searchField}>
                        <TextField
                            label="Search icons"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            fullWidth
                        />
                    </div>
                    <div className={classes.iconGrid}>
                        {iconType === 'ds' && filteredDsIcons.map(iconName => (
                            <Tooltip key={iconName} title={iconName}>
                                <div
                                    className={`${classes.iconCell} ${iconName === value && iconTypeProp === 'ds' ? classes.iconCellSelected : ''}`}
                                    onClick={() => handleSelect(iconName)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => { if (e.key === 'Enter') handleSelect(iconName); }}
                                    aria-label={iconName}
                                >
                                    <Icon name={iconName} style={{ color: 'blue' }} />
                                </div>
                            </Tooltip>
                        ))}
                        {iconType === 'fa' && filteredFaIcons.map(icon => (
                            <Tooltip key={icon.name} title={icon.label}>
                                <div
                                    className={`${classes.iconCell} ${icon.name === value && iconTypeProp === 'fa' ? classes.iconCellSelected : ''}`}
                                    onClick={() => handleSelect(icon.name)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => { if (e.key === 'Enter') handleSelect(icon.name); }}
                                    aria-label={icon.label}
                                >
                                    <FAIcon name={icon.name} style={{ color: 'blue' }} />
                                </div>
                            </Tooltip>
                        ))}
                    </div>
                </div>
            </Popper>
        </>
    );
}

IconSelector.propTypes = {
    value: PropTypes.string,
    iconType: PropTypes.oneOf(['ds', 'fa']),
    onChange: PropTypes.func.isRequired
};

export { FAIcon };
export default IconSelector;
