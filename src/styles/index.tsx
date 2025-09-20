import type { ComponentProps } from "react";

// ------------------- CONTAINERS -------------------

export const Container = ({ children, className, ...props }: ComponentProps<"div">) => (
  <div className={`max-w-[600px] mx-auto p-4 min-h-dvh ${className}`} {...props}>{children}</div>
)

export const Between = ({ children, className, ...props }: ComponentProps<"div">) => (
  <div className={`w-full flex justify-between items-center gap-4 ${className}`} {...props}>{children}</div>
)

export const Gap = ({ children, className, ...props }: ComponentProps<"div">) => (
  <div className={`flex flex-col gap-4 ${className}`} {...props}>{children}</div>
)

export const Flex = ({ children, className, space = 'gap-4', ...props }: ComponentProps<"div"> & { space?: string }) => (
  <div className={`flex items-center ${space} ${className}`} {...props}>{children}</div>
)

// ------------------- TITLES -------------------

export const SectionTitle = ({ children, className, ...props }: ComponentProps<"h1">) => (
  <h1 className={`text-center font-bold text-2xl ${className}`} {...props}>{children}</h1>
)

export const SectionSubTitle = ({ children, className, ...props }: ComponentProps<"h4">) => (
  <h4 className={`text-center text-gray-500 text-sm mb-4 ${className}`} {...props}>{children}</h4>
)

export const Title = ({ children, className, ...props }: ComponentProps<"h4">) => (
  <h4 className={`text-md font-bold ${className}`} {...props}>{children}</h4>
)

export const Subtitle = ({ children, className, ...props }: ComponentProps<"h4">) => (
  <div className="max-w-screen-sm sm:max-w-max text-gray-500">
    <h4 className={`overflow-hidden text-ellipsis whitespace-nowrap text-sm ${className}`} {...props}>{children}</h4>
  </div>
)

export const HiddenTitle = ({ children, className, ...props }: ComponentProps<"h4">) => (
  <div className="max-w-40 sm:max-w-max">
    <h4 className={`overflow-hidden text-ellipsis whitespace-nowrap text-sm ${className}`} {...props}>{children}</h4>
  </div>
)

export const HiddenSubtitle = ({ children, className, ...props }: ComponentProps<"h4">) => (
  <div className="max-w-40 sm:max-w-max text-gray-500">
    <h4 className={`overflow-hidden text-ellipsis whitespace-nowrap text-sm ${className}`} {...props}>{children}</h4>
  </div>
)