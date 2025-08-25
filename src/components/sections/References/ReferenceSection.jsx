import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSwipeable } from "react-swipeable";
import ReferenceCard from "./ReferenceCard";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useTheme } from "../../../contexts/ThemeContext";
import useMobile from "../../../hooks/useMobile";
import SectionHeading from "../../ui/common/SectionHeading";

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    position: "absolute",
  }),
  center: {
    x: 0,
    opacity: 1,
    position: "relative",
    transitionEnd: { position: "relative" },
  },
  exit: (direction) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    position: "absolute",
  }),
};

