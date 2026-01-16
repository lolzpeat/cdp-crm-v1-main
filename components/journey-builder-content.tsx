"use client"

import { useState } from "react"
import {
  Play,
  Pause,
  Save,
  Zap,
  GitBranch,
  Send,
  Clock,
  Target,
  Flag,
  Mail,
  MessageSquare,
  Phone,
  UserPlus,
  ClipboardList,
  Ticket,
  Webhook,
  X,
  Users,
  Eye,
  AlertCircle,
  ShoppingCart,
  CreditCard,
  FileText,
  Calendar,
  TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Mode = "B2B" | "B2C" | "Hybrid"

type NodeType = "trigger" | "condition" | "action" | "wait" | "split" | "goal"

interface Node {
  id: string
  type: NodeType
  label: string
  config?: Record<string, any>
  x: number
  y: number
}

interface Connection {
  from: string
  to: string
}

const nodeTemplates = {
  trigger: {
    b2c: [
      { id: "view_product", label: "View Product", icon: Eye },
      { id: "add_to_cart", label: "Add to Cart", icon: ShoppingCart },
      { id: "purchase", label: "Purchase Complete", icon: CreditCard },
      { id: "abandoned_cart", label: "Abandoned Cart", icon: AlertCircle },
    ],
    b2b: [
      { id: "stage_change", label: "Deal Stage Change", icon: TrendingUp },
      { id: "renewal_due", label: "Renewal Due", icon: Calendar },
      { id: "sla_breach", label: "Ticket SLA Breach", icon: AlertCircle },
      { id: "contract_signed", label: "Contract Signed", icon: FileText },
    ],
  },
  action: [
    { id: "send_email", label: "Send Email", icon: Mail },
    { id: "send_line", label: "Send LINE Message", icon: MessageSquare },
    { id: "send_sms", label: "Send SMS", icon: Phone },
    { id: "assign_sales", label: "Assign to Sales", icon: UserPlus },
    { id: "create_task", label: "Create Task", icon: ClipboardList },
    { id: "create_ticket", label: "Create Ticket", icon: Ticket },
    { id: "webhook", label: "Call Webhook", icon: Webhook },
  ],
}

export default function JourneyBuilderContent({ mode }: { mode: Mode }) {
  const [nodes, setNodes] = useState<Node[]>([
    {
      id: "start",
      type: "trigger",
      label: "Journey Start",
      x: 100,
      y: 100,
    },
  ])
  const [connections, setConnections] = useState<Connection[]>([])
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [audienceType, setAudienceType] = useState<"segment" | "account">("segment")
  const [isSimulating, setIsSimulating] = useState(false)
  const [showNodePalette, setShowNodePalette] = useState(false)

  const addNode = (type: NodeType) => {
    const newNode: Node = {
      id: `node-${Date.now()}`,
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node`,
      x: 300 + nodes.length * 50,
      y: 100 + nodes.length * 50,
    }
    setNodes([...nodes, newNode])
    setShowNodePalette(false)
  }

  const deleteNode = (nodeId: string) => {
    setNodes(nodes.filter((n) => n.id !== nodeId))
    setConnections(connections.filter((c) => c.from !== nodeId && c.to !== nodeId))
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null)
    }
  }

  const updateNodeConfig = (nodeId: string, config: Record<string, any>) => {
    setNodes(nodes.map((n) => (n.id === nodeId ? { ...n, config: { ...n.config, ...config } } : n)))
  }

  const getNodeIcon = (type: NodeType) => {
    switch (type) {
      case "trigger":
        return Zap
      case "condition":
        return GitBranch
      case "action":
        return Send
      case "wait":
        return Clock
      case "split":
        return Target
      case "goal":
        return Flag
      default:
        return Zap
    }
  }

  const getNodeColor = (type: NodeType) => {
    switch (type) {
      case "trigger":
        return "bg-[#10B981] border-[#059669]"
      case "condition":
        return "bg-[#F59E0B] border-[#D97706]"
      case "action":
        return "bg-[#3B82F6] border-[#2563EB]"
      case "wait":
        return "bg-[#8B5CF6] border-[#7C3AED]"
      case "split":
        return "bg-[#EC4899] border-[#DB2777]"
      case "goal":
        return "bg-[#FFFF00] border-[#000000]"
      default:
        return "bg-gray-500 border-gray-600"
    }
  }

  return (
    <div className="h-full bg-[#F5F5F5] flex">
      {/* Left Panel - Node Palette */}
      <div className="w-64 bg-white border-r border-[#CCCCCC] p-4 overflow-y-auto">
        <h3 className="font-bold text-[#000000] mb-4">Node Palette</h3>

        {/* Trigger Nodes */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-[#666666] mb-2 uppercase">Triggers</h4>
          <div className="space-y-2">
            {mode === "B2C" || mode === "Hybrid" ? (
              <div className="mb-3">
                <p className="text-xs text-[#999999] mb-2">B2C Events</p>
                {nodeTemplates.trigger.b2c.map((template) => {
                  const Icon = template.icon
                  return (
                    <button
                      key={template.id}
                      onClick={() => addNode("trigger")}
                      className="w-full flex items-center gap-2 p-2 rounded bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 transition-colors mb-2"
                    >
                      <Icon className="w-4 h-4 text-[#10B981]" />
                      <span className="text-sm text-[#000000]">{template.label}</span>
                    </button>
                  )
                })}
              </div>
            ) : null}

            {mode === "B2B" || mode === "Hybrid" ? (
              <div>
                <p className="text-xs text-[#999999] mb-2">B2B Events</p>
                {nodeTemplates.trigger.b2b.map((template) => {
                  const Icon = template.icon
                  return (
                    <button
                      key={template.id}
                      onClick={() => addNode("trigger")}
                      className="w-full flex items-center gap-2 p-2 rounded bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 transition-colors mb-2"
                    >
                      <Icon className="w-4 h-4 text-[#10B981]" />
                      <span className="text-sm text-[#000000]">{template.label}</span>
                    </button>
                  )
                })}
              </div>
            ) : null}
          </div>
        </div>

        {/* Flow Control Nodes */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-[#666666] mb-2 uppercase">Flow Control</h4>
          <div className="space-y-2">
            <button
              onClick={() => addNode("condition")}
              className="w-full flex items-center gap-2 p-2 rounded bg-[#F59E0B]/10 hover:bg-[#F59E0B]/20 border border-[#F59E0B]/30 transition-colors"
            >
              <GitBranch className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-sm text-[#000000]">Condition</span>
            </button>
            <button
              onClick={() => addNode("wait")}
              className="w-full flex items-center gap-2 p-2 rounded bg-[#8B5CF6]/10 hover:bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 transition-colors"
            >
              <Clock className="w-4 h-4 text-[#8B5CF6]" />
              <span className="text-sm text-[#000000]">Wait</span>
            </button>
            <button
              onClick={() => addNode("split")}
              className="w-full flex items-center gap-2 p-2 rounded bg-[#EC4899]/10 hover:bg-[#EC4899]/20 border border-[#EC4899]/30 transition-colors"
            >
              <Target className="w-4 h-4 text-[#EC4899]" />
              <span className="text-sm text-[#000000]">A/B Split</span>
            </button>
          </div>
        </div>

        {/* Action Nodes */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-[#666666] mb-2 uppercase">Actions</h4>
          <div className="space-y-2">
            {nodeTemplates.action.map((template) => {
              const Icon = template.icon
              return (
                <button
                  key={template.id}
                  onClick={() => addNode("action")}
                  className="w-full flex items-center gap-2 p-2 rounded bg-[#3B82F6]/10 hover:bg-[#3B82F6]/20 border border-[#3B82F6]/30 transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#3B82F6]" />
                  <span className="text-sm text-[#000000]">{template.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Goal Node */}
        <div>
          <h4 className="text-sm font-semibold text-[#666666] mb-2 uppercase">Goal</h4>
          <button
            onClick={() => addNode("goal")}
            className="w-full flex items-center gap-2 p-2 rounded bg-[#FFFF00]/30 hover:bg-[#FFFF00]/50 border-2 border-[#FFFF00] transition-colors"
          >
            <Flag className="w-4 h-4 text-[#000000]" />
            <span className="text-sm text-[#000000] font-semibold">Goal</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Toolbar */}
        <div className="bg-white border-b border-[#CCCCCC] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-[#000000]">Journey Builder</h2>
              <span className="text-sm px-3 py-1 bg-[#F5F5F5] rounded text-[#666666]">
                {mode === "B2B" ? "B2B Journey" : mode === "B2C" ? "B2C Journey" : "Hybrid Journey"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Audience Selector */}
              <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F5] rounded-lg">
                <Users className="w-4 h-4 text-[#666666]" />
                <select
                  value={audienceType}
                  onChange={(e) => setAudienceType(e.target.value as "segment" | "account")}
                  className="bg-transparent text-sm text-[#000000] font-medium focus:outline-none"
                >
                  <option value="segment">Segment</option>
                  <option value="account">Account List</option>
                </select>
              </div>

              {/* Test/Simulation Mode */}
              <Button
                onClick={() => setIsSimulating(!isSimulating)}
                variant="outline"
                className={`${isSimulating ? "bg-[#FFFF00] text-[#000000] border-[#FFFF00]" : ""}`}
              >
                {isSimulating ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                {isSimulating ? "Stop Test" : "Test Journey"}
              </Button>

              <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
                <Save className="w-4 h-4 mr-2" />
                Save Journey
              </Button>
            </div>
          </div>

          {/* Audience Selection Details */}
          <div className="mt-4 p-3 bg-[#F5F5F5] rounded-lg">
            <p className="text-sm text-[#666666] mb-2">
              <strong className="text-[#000000]">Selected Audience:</strong>{" "}
              {audienceType === "segment" ? "VIP Customers (1,250 users)" : "Enterprise Accounts (45 accounts)"}
            </p>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-[#FAFAFA] overflow-auto relative p-8">
          {isSimulating && (
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-[#000000] text-[#FFFF00] px-6 py-3 rounded-lg shadow-lg flex items-center gap-3">
                <div className="w-2 h-2 bg-[#FFFF00] rounded-full animate-pulse" />
                <span className="font-semibold">Simulation Mode Active</span>
              </div>
            </div>
          )}

          {/* Render Nodes */}
          <div className="relative min-h-[800px]">
            {nodes.map((node) => {
              const Icon = getNodeIcon(node.type)
              const isSelected = selectedNode?.id === node.id

              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`absolute cursor-pointer transition-all ${isSelected ? "ring-4 ring-[#FFFF00]" : ""}`}
                  style={{ left: node.x, top: node.y }}
                >
                  <Card
                    className={`w-48 p-4 ${getNodeColor(node.type)} text-white border-2 hover:shadow-lg transition-all`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Icon className="w-5 h-5" />
                      {node.id !== "start" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteNode(node.id)
                          }}
                          className="p-1 hover:bg-white/20 rounded"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    <h4 className="font-semibold text-sm mb-1">{node.label}</h4>
                    <p className="text-xs opacity-80 capitalize">{node.type}</p>

                    {/* Connection points */}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rounded-full border-2 border-current" />
                  </Card>
                </div>
              )
            })}

            {nodes.length === 1 && (
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <p className="text-[#999999] mb-4">Drag nodes from the left panel to build your journey</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Panel - Properties */}
      {selectedNode && (
        <div className="w-80 bg-white border-l border-[#CCCCCC] p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#000000]">Properties</h3>
            <button onClick={() => setSelectedNode(null)} className="p-1 hover:bg-[#F5F5F5] rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Node Label */}
            <div>
              <label className="block text-sm font-medium text-[#000000] mb-2">Node Label</label>
              <input
                type="text"
                value={selectedNode.label}
                onChange={(e) => {
                  const updated = nodes.map((n) => (n.id === selectedNode.id ? { ...n, label: e.target.value } : n))
                  setNodes(updated)
                  setSelectedNode({ ...selectedNode, label: e.target.value })
                }}
                className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
              />
            </div>

            {/* Node Type Specific Properties */}
            {selectedNode.type === "trigger" && (
              <div>
                <label className="block text-sm font-medium text-[#000000] mb-2">Trigger Event</label>
                <select className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
                  <option>Select event...</option>
                  {mode === "B2C" || mode === "Hybrid" ? (
                    <>
                      <option>View Product</option>
                      <option>Add to Cart</option>
                      <option>Purchase</option>
                    </>
                  ) : null}
                  {mode === "B2B" || mode === "Hybrid" ? (
                    <>
                      <option>Stage Change</option>
                      <option>Renewal Due</option>
                      <option>SLA Breach</option>
                    </>
                  ) : null}
                </select>
              </div>
            )}

            {selectedNode.type === "action" && (
              <>
                <div>
                  <label className="block text-sm font-medium text-[#000000] mb-2">Action Type</label>
                  <select className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
                    <option>Send Email</option>
                    <option>Send LINE Message</option>
                    <option>Send SMS</option>
                    <option>Assign to Sales</option>
                    <option>Create Task</option>
                    <option>Create Ticket</option>
                    <option>Call Webhook</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#000000] mb-2">Content Template</label>
                  <select className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
                    <option>Welcome Message</option>
                    <option>Promotion 20% Off</option>
                    <option>Follow-up Email</option>
                  </select>
                </div>
              </>
            )}

            {selectedNode.type === "wait" && (
              <div>
                <label className="block text-sm font-medium text-[#000000] mb-2">Wait Duration</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="1"
                    className="flex-1 px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
                  />
                  <select className="px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
                    <option>Minutes</option>
                    <option>Hours</option>
                    <option>Days</option>
                    <option>Weeks</option>
                  </select>
                </div>
              </div>
            )}

            {selectedNode.type === "condition" && (
              <div>
                <label className="block text-sm font-medium text-[#000000] mb-2">Condition</label>
                <select className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00] mb-2">
                  <option>Has opened email</option>
                  <option>Has clicked link</option>
                  <option>Purchase amount greater than</option>
                  <option>Is VIP customer</option>
                </select>
                <input
                  type="text"
                  placeholder="Value..."
                  className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
                />
              </div>
            )}

            {selectedNode.type === "split" && (
              <div>
                <label className="block text-sm font-medium text-[#000000] mb-2">Split Type</label>
                <select className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
                  <option>A/B Test (50/50)</option>
                  <option>A/B/C Test (33/33/33)</option>
                  <option>Custom Split</option>
                </select>
              </div>
            )}

            {selectedNode.type === "goal" && (
              <div>
                <label className="block text-sm font-medium text-[#000000] mb-2">Goal Metric</label>
                <select className="w-full px-3 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
                  <option>Purchase Completed</option>
                  <option>Email Opened</option>
                  <option>Link Clicked</option>
                  <option>Deal Closed</option>
                </select>
              </div>
            )}

            {/* Delete Node Button */}
            {selectedNode.id !== "start" && (
              <Button
                onClick={() => deleteNode(selectedNode.id)}
                variant="destructive"
                className="w-full bg-[#E74C3C] hover:bg-[#C0392B]"
              >
                <X className="w-4 h-4 mr-2" />
                Delete Node
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
