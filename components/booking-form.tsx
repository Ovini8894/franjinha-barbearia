"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, MessageCircle, User, Phone } from "lucide-react"

export function BookingForm() {
  const [formData, setFormData] = useState({
    childName: "",
    parentName: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  })

  const services = [
    { value: "corte-infantil", label: "Corte Infantil - R$ 25" },
    { value: "corte-desenho", label: "Corte + Desenho - R$ 35" },
    { value: "primeira-vez", label: "Primeira Vez - R$ 30" },
  ]

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Criar mensagem para WhatsApp
    const message = `🎨 *AGENDAMENTO FRAJINHA* 🎨

👶 *Criança:* ${formData.childName}
👨‍👩‍👧‍👦 *Responsável:* ${formData.parentName}
📱 *Telefone:* ${formData.phone}
✂️ *Serviço:* ${services.find((s) => s.value === formData.service)?.label}
📅 *Data:* ${new Date(formData.date).toLocaleDateString("pt-BR")}
🕐 *Horário:* ${formData.time}
${formData.notes ? `📝 *Observações:* ${formData.notes}` : ""}

Gostaria de confirmar este agendamento! 😊`

    // Codificar a mensagem para URL
    const encodedMessage = encodeURIComponent(message)

    // Número do WhatsApp (substitua pelo número real da barbearia)
    const whatsappNumber = "5511999999999" // Formato: código do país + DDD + número

    // Abrir WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Data mínima (hoje)
  const today = new Date().toISOString().split("T")[0]

  return (
    <Card className="hover-lift transition-all duration-300">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl text-primary flex items-center justify-center gap-2">
          <MessageCircle className="h-6 w-6" />
          Agendar via WhatsApp
        </CardTitle>
        <CardDescription className="text-base">Preencha os dados e envie direto para nosso WhatsApp!</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="childName" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Nome da Criança
              </Label>
              <Input
                id="childName"
                placeholder="Ex: João Silva"
                value={formData.childName}
                onChange={(e) => handleInputChange("childName", e.target.value)}
                required
                className="focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="parentName" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Nome do Responsável
              </Label>
              <Input
                id="parentName"
                placeholder="Ex: Maria Silva"
                value={formData.parentName}
                onChange={(e) => handleInputChange("parentName", e.target.value)}
                required
                className="focus:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Telefone/WhatsApp
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(11) 99999-9999"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              required
              className="focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="service">Serviço Desejado</Label>
            <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)} required>
              <SelectTrigger className="focus:ring-primary">
                <SelectValue placeholder="Escolha o serviço" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.value} value={service.value}>
                    {service.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Data Preferida
              </Label>
              <Input
                id="date"
                type="date"
                min={today}
                value={formData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                required
                className="focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Horário Preferido
              </Label>
              <Select value={formData.time} onValueChange={(value) => handleInputChange("time", value)} required>
                <SelectTrigger className="focus:ring-primary">
                  <SelectValue placeholder="Escolha o horário" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Observações (opcional)</Label>
            <Textarea
              id="notes"
              placeholder="Alguma observação especial sobre o corte ou sobre a criança..."
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              className="focus:ring-primary"
              rows={3}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-secondary hover:bg-secondary/90 text-lg py-6 hover-lift"
            disabled={
              !formData.childName ||
              !formData.parentName ||
              !formData.phone ||
              !formData.service ||
              !formData.date ||
              !formData.time
            }
          >
            <MessageCircle className="h-5 w-5 mr-2" />
            Enviar para WhatsApp
          </Button>
        </form>

        <div className="mt-6 p-4 bg-accent/10 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            📱 Ao clicar no botão, você será redirecionado para o WhatsApp com sua mensagem pronta!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
