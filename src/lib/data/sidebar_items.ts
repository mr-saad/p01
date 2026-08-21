import type { NavItem } from "$lib/types";
import Analytics01Icon from "@hugeicons/core-free-icons/Analytics01Icon";
import BoxesIcon from "@hugeicons/core-free-icons/BoxesIcon";
import BriefcaseDollarIcon from "@hugeicons/core-free-icons/BriefcaseDollarIcon";
import DollarSend01Icon from "@hugeicons/core-free-icons/DollarSend01Icon";
import DollarSquareIcon from "@hugeicons/core-free-icons/DollarSquareIcon";
import LayoutPanelLeftIcon from "@hugeicons/core-free-icons/LayoutPanelLeftIcon";
import Settings03Icon from "@hugeicons/core-free-icons/Settings03Icon";
import Store02Icon from "@hugeicons/core-free-icons/Store02Icon";
import UserGroup03Icon from "@hugeicons/core-free-icons/UserGroup03Icon";

export default [
	{
		icon: LayoutPanelLeftIcon,
		title: "Dashboard",
		route: "/"
	}, {
		icon: DollarSquareIcon,
		title: "Sales",
		route: "/sales"
	}, {
		icon: DollarSend01Icon,
		title: "Purchases",
		route: "/purchases"
	}, {
		icon: UserGroup03Icon,
		title: "Customers",
		route: "/customers"
	},
	{
		icon: Store02Icon,
		title: "Vendors",
		route: "/vendors"
	}, {
		icon: BoxesIcon,
		title: "Inventory",
		route: "/inventory"
	},
	{
		icon: BriefcaseDollarIcon,
		title: "Payments",
		route: "/payments"
	},
	{
		icon: Analytics01Icon,
		title: "Reports",
		route: "/reports"
	},
	{
		icon: Settings03Icon,
		title: "Settings",
		route: "/settings"
	},
] satisfies NavItem[]