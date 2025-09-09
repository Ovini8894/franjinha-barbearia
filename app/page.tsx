import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Phone, Star, Scissors, Heart, Users } from "lucide-react"
import Image from "next/image"
import { BookingForm } from "@/components/booking-form"

export default function Home() {
  const services = [
    {
      name: "Corte Infantil",
      description: "Corte especial para crianças com muito carinho",
      price: "R$ 25",
      duration: "30 min",
      icon: <Scissors className="h-6 w-6" />,
    },
    {
      name: "Corte + Desenho",
      description: "Corte com desenho personalizado no cabelo",
      price: "R$ 35",
      duration: "45 min",
      icon: <Star className="h-6 w-6" />,
    },
    {
      name: "Primeira Vez",
      description: "Experiência especial para o primeiro corte",
      price: "R$ 30",
      duration: "40 min",
      icon: <Heart className="h-6 w-6" />,
    },
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      text: "Meu filho adora vir aqui! O ambiente é super divertido e as profissionais são incríveis.",
      rating: 5,
    },
    {
      name: "João Santos",
      text: "A melhor barbearia infantil da cidade! Minha filha sempre sai feliz e com um corte lindo.",
      rating: 5,
    },
    {
      name: "Ana Costa",
      text: "Profissionais super carinhosas e ambiente colorido que as crianças adoram!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-full animate-wiggle">
              <Scissors className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-primary">Frajinha</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#servicos" className="text-foreground hover:text-primary transition-colors">
              Serviços
            </a>
            <a href="#galeria" className="text-foreground hover:text-primary transition-colors">
              Galeria
            </a>
            <a href="#depoimentos" className="text-foreground hover:text-primary transition-colors">
              Depoimentos
            </a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
          <Button className="bg-secondary hover:bg-secondary/90">
            <Phone className="h-4 w-4 mr-2" />
            Ligar Agora
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent/20 to-secondary/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              A Barbearia Mais <span className="text-primary">Divertida</span> para Crianças!
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Um ambiente colorido e alegre onde seu filho vai amar cortar o cabelo. Profissionais especializadas em
              atendimento infantil com muito carinho e diversão!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-4 hover-lift">
                <Calendar className="h-5 w-5 mr-2" />
                Agendar Agora
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 hover-lift bg-transparent">
                <MapPin className="h-5 w-5 mr-2" />
                Ver Localização
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Horário de Funcionamento */}
      <section className="py-12 bg-secondary/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center hover-lift">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center justify-center gap-2">
                <Clock className="h-6 w-6" />
                Horário de Funcionamento
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-lg space-y-2">
                <p className="font-semibold">Segunda a Sexta-feira</p>
                <p className="text-muted-foreground">9:00 às 12:00 e 14:00 às 18:30</p>
                <Badge variant="secondary" className="mt-4">
                  Fechado aos domingos
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-foreground mb-4">Nossos Serviços</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Oferecemos cortes especiais pensados para deixar as crianças felizes e confortáveis
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover-lift transition-all duration-300 hover:shadow-lg">
                <CardHeader className="text-center">
                  <div className="bg-primary/10 text-primary p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center animate-bounce-gentle">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                    <Badge variant="outline">{service.duration}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-foreground mb-4">Nossa Galeria</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Veja como é divertido e colorido o ambiente da Frajinha!
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-CabULCyGbvoZHbdbAgxmhIaml2ytt6.png"
                alt="Interior colorido da barbearia com decoração infantil"
                width={400}
                height={300}
                className="rounded-lg hover-lift transition-transform duration-300 w-full h-auto"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-P3SL9Y3bPuXdOrIpCqW9SNFXiZw3PT.png"
                alt="Criança sendo atendida na barbearia"
                width={400}
                height={300}
                className="rounded-lg hover-lift transition-transform duration-300 w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dUKizsswywTOglsiyQmmRnimyEHuQ8.png"
                alt="Crianças com personagens Disney na barbearia"
                width={400}
                height={300}
                className="rounded-lg hover-lift transition-transform duration-300 w-full h-auto"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ug9xN4N7U6LEMGJ1tZoc22TQlkfPSF.png"
                alt="Sala infantil com decoração temática"
                width={400}
                height={300}
                className="rounded-lg hover-lift transition-transform duration-300 w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-rxwQ9TnOw2JQO480wDZk1dmXdwRpDx.png"
                alt="Profissional cortando cabelo de criança"
                width={400}
                height={300}
                className="rounded-lg hover-lift transition-transform duration-300 w-full h-auto"
              />
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Wz2rBZMIL3jx13MtR7lSGmaeVWGmFl.png"
                alt="Fachada externa da barbearia"
                width={400}
                height={300}
                className="rounded-lg hover-lift transition-transform duration-300 w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Agendamento */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-foreground mb-4">Agende seu Horário</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Escolha o melhor horário para seu filho e envie direto para nosso WhatsApp!
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-foreground mb-4">O que os Pais Dizem</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Veja os depoimentos de famílias que já conhecem a Frajinha
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-primary text-primary-foreground p-2 rounded-full">
                  <Scissors className="h-6 w-6" />
                </div>
                <h4 className="text-xl font-bold text-primary">Frajinha</h4>
              </div>
              <p className="text-muted-foreground mb-4">A barbearia infantil mais divertida e colorida da cidade!</p>
              <div className="flex space-x-4">
                <Button size="sm" variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  Instagram
                </Button>
                <Button size="sm" variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-4">Contato</h5>
              <div className="space-y-2 text-muted-foreground">
                <p className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  (11) 99999-9999
                </p>
                <p className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Rua das Crianças, 123 - São Paulo
                </p>
              </div>
            </div>
            <div>
              <h5 className="font-semibold text-foreground mb-4">Horários</h5>
              <div className="space-y-2 text-muted-foreground">
                <p>Segunda a Sexta:</p>
                <p>9:00 às 12:00</p>
                <p>14:00 às 18:30</p>
                <Badge variant="outline" className="mt-2">
                  Fechado aos domingos
                </Badge>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Barbearia Frajinha. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
