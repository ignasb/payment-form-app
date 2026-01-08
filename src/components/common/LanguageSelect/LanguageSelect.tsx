import {useState} from 'react';
import {Box, Button, Menu, MenuItem, Typography} from '@mui/material';
import {useTranslation} from "react-i18next";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ukUrl from '../../../assets/uk.svg';
import ltUrl from '../../../assets/lt.svg';
import type {Language} from "../../../types";


type LanguageItem = {
    code: Language;
    label: string;
    flag: string;
}

export default function LanguageSelect() {
    const {i18n, t} = useTranslation();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const LANGUAGES: LanguageItem[] = [
        {code: 'en', label: t('en'), flag: ukUrl},
        {code: 'lt', label: t('lt'), flag: ltUrl},
    ];

    const currentLanguage = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLanguageChange = (code: string) => {
        i18n.changeLanguage(code);
        handleClose();
    };

    return (
        <Box>
            <Button
                aria-label="select language"
                aria-controls={open ? 'language-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
                color="inherit"
                startIcon={
                    <Box
                        component="img"
                        src={currentLanguage.flag}
                        sx={{width: 20, height: 14, borderRadius: '2px'}}
                        alt=""
                    />
                }
                endIcon={<KeyboardArrowDownIcon/>}
            >
                {currentLanguage.code}
            </Button>
            <Menu
                id="language-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
            >
                {LANGUAGES.map((lang) => (
                    <MenuItem
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        selected={i18n.language === lang.code}
                    >
                        <Box sx={{display: 'flex', alignItems: 'center', gap: 1.5}}>
                            <Box
                                component="img"
                                src={lang.flag}
                                sx={{width: 20, height: 14, borderRadius: '2px'}}
                                alt=""
                            />
                            <Typography variant="body2">{t(lang.code)}</Typography>
                        </Box>
                    </MenuItem>
                ))}
            </Menu>
        </Box>
    );
}
