"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "@base-ui/react/toast"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { XIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const toastManager = ToastPrimitive.createToastManager()
let toastSeq = 0

type ToastAddOptions = Parameters<typeof toastManager.add>[0]

const toast = {
  ...toastManager,
  add(options: ToastAddOptions) {
    const duration = options.timeout ?? 5000
    const seq = ++toastSeq
    return toastManager.add({
      ...options,
      timeout: 0,
      data: {
        ...(typeof options.data === "object" && options.data !== null
          ? options.data
          : {}),
        duration,
        seq,
      },
    })
  },
}

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />
}

function ToastViewport({ className, ...props }: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:w-full",
        className
      )}
      {...props}
    />
  )
}

function Toast({ className, style, ...props }: ToastPrimitive.Root.Props) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      style={style}
      className={cn(
        "group/toast pointer-events-auto absolute right-0 bottom-0 w-full origin-bottom rounded-2xl border bg-popover text-popover-foreground shadow-lg will-change-transform outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "[--gap:0.75rem] [--peek:0.65rem] [--scale:calc(max(0.8,1-(var(--queue-index,0)*0.06)))]",
        "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--queue-index,0)*var(--peek))))_scale(var(--scale))] [transition:transform_400ms_cubic-bezier(0.22,1,0.36,1),opacity_400ms]",
        "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
        "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--queue-index,0)*-5.5rem))_scale(1)]",
        "data-starting-style:opacity-0 data-starting-style:[transform:translateY(120%)]",
        "data-ending-style:opacity-0 data-ending-style:[transform:translateY(120%)]",
        className
      )}
      {...props}
    />
  )
}

function ToastContent({ className, ...props }: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex items-center gap-3 overflow-hidden p-4 transition-opacity duration-200 group-data-[queue-behind=true]/toast:opacity-0 group-data-expanded/toast:group-data-[queue-behind=true]/toast:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function ToastAction({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  )
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close toast"
      render={render}
      className={cn(
        "relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <XIcon aria-hidden="true" />
      )}
    </ToastPrimitive.Close>
  )
}

function ToastIcon({ type }: { type: string | undefined }) {
  let icon: React.ReactNode = null

  if (type === "success") {
    icon = (
      <CircleCheckIcon className="text-emerald-600" aria-hidden="true" />
    )
  }

  if (type === "info") {
    icon = (
      <InfoIcon className="text-blue-600" aria-hidden="true" />
    )
  }

  if (type === "warning") {
    icon = (
      <TriangleAlertIcon className="text-amber-600" aria-hidden="true" />
    )
  }

  if (type === "error") {
    icon = (
      <OctagonXIcon className="text-red-600" aria-hidden="true" />
    )
  }

  if (type === "loading") {
    icon = (
      <Loader2Icon className="animate-spin text-[#1A2C50]" aria-hidden="true" />
    )
  }

  if (!icon) {
    return null
  }

  return (
    <span
      data-slot="toast-icon"
      className="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
    </span>
  )
}

const toastTypeStyles: Record<string, string> = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-950",
  info: "border-blue-200 bg-blue-50 text-blue-950",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
  error: "border-red-200 bg-red-50 text-red-950",
  loading: "border-slate-200 bg-slate-50 text-slate-900",
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  const orderedToasts = [...toasts].sort(
    (a, b) => ((a.data?.seq as number) ?? 0) - ((b.data?.seq as number) ?? 0)
  )
  const frontToast = orderedToasts[0]
  const frontId = frontToast?.id
  const frontDuration =
    typeof frontToast?.data?.duration === "number"
      ? frontToast.data.duration
      : 5000

  React.useEffect(() => {
    if (!frontId || frontDuration <= 0) return

    const timer = setTimeout(() => {
      toastManager.close(frontId)
    }, frontDuration)

    return () => clearTimeout(timer)
  }, [frontId, frontDuration])

  return orderedToasts.map((toastItem, index) => {
    return (
      <Toast
        key={toastItem.id}
        toast={toastItem}
        data-queue-behind={index > 0 ? "true" : undefined}
        style={
          {
            "--queue-index": index,
            zIndex: 1000 - index,
          } as React.CSSProperties
        }
        className={toastItem.type ? toastTypeStyles[toastItem.type] : undefined}
      >
        <ToastContent>
          <ToastIcon type={toastItem.type} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <ToastTitle />
            <ToastDescription />
          </div>
          <ToastAction />
          <ToastClose />
        </ToastContent>
      </Toast>
    )
  })
}

function Toaster({
  children,
  toastManager: manager = toastManager,
  timeout = 0,
  limit = 5,
  ...props
}: ToastPrimitive.Provider.Props) {
  return (
    <ToastProvider toastManager={manager} timeout={timeout} limit={limit} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  )
}

const createToastManager = ToastPrimitive.createToastManager
const useToastManager = ToastPrimitive.useToastManager

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
}
