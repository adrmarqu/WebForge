import { login } from "./admin/login";
import { profile } from "./admin/profile";
import { btn, dialog } from "./common";
import { builders } from "./dash/builders";
import { decoration } from "./dash/decoration";
import { stats, updates, welcome } from "./dash/panel";
import { general, langs, website } from "./dash/general";
import { media } from "./dash/media";
import { nav } from "./dash/nav";
import { project } from "./dash/project";
import { footer } from "./layout/footer";
import { header } from "./layout/header";
import { errors } from "./messages/errors";
import { success } from "./messages/success";
import { home } from "./others/home";

export const es =
{
    /* Common */
    btn,
    dialog,
    /* Messages */
    errors,
    success,
    /* Layouts */
    header,
    footer,
    /* Admin */
    login,
    profile,
    /* Dashboard */
    nav,
    decoration,
    welcome,
    updates,
    stats,
    general,
    website,
    langs,
    builders,
    media,
    project,
    /* Editor */
    /* Others */
    home
};