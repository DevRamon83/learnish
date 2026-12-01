import { useMemo } from "react";

export const useLessonsMap = (lessonsMap) => {
  const levels = [
    ...new Set(Array.from(lessonsMap.values()).flatMap((obj) => obj.level)),
  ];

  const levelsObj = useMemo(() => {
    const map = { a1: {}, a2: {}, b1: {}, b2: {}, c1: {}, c2: {} };
    for (const key of lessonsMap.keys()) {
      const obj = lessonsMap.get(key);
      map[obj.level][key] = { index: obj.index, title: obj.title };
    }
    return map;
  }, [lessonsMap]);

  return { levels, levelsObj };
};
