import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send, Clock, MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z.string()
    .trim()
    .email({ message: "Please enter a valid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  subject: z.string()
    .trim()
    .min(1, { message: "Subject is required" })
    .max(150, { message: "Subject must be less than 150 characters" }),
  message: z.string()
    .trim()
    .min(10, { message: "Message must be at least 10 characters" })
    .max(1000, { message: "Message must be less than 1000 characters" })
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  // const [name , setName] = useState("");
  // const [email , setEmail] = useState("");
  // const [subject , setSubject] = useState("");
  // const [message , setMessage] = useState("");
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
          const response = await fetch("https://new-portfolio-bewf.onrender.com/add_client" , {
      method:"POST",
       headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }) 
     if (!response.ok) throw new Error("Network response was not ok");

    const result = await response.json();
    console.log("Server response:", result);
    console.log("Form submitted with validated data:", data);
    
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    
    form.reset();
    } catch (error) {
       console.error("Error submitting form:", error);
    toast({
      title: "Something went wrong!",
      description: "Please try again later.",
      variant: "destructive",
    });
    }

  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "rathipreet28@gmail.com",
      color: "secondary",
      href: "mailto:developer@example.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9068885336",
      color: "primary",
      href: "tel:+15551234567"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Saharanpur Uttar Pradesh",
      color: "accent",
      href: "#"
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "Within 24 hours",
      color: "secondary",
      href: "#"
    }
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-accent opacity-5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-secondary">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I'd love to hear from you. 
            Let's create something amazing together!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-6 animate-fade-in">
            <div className="p-8 bg-card border border-border rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
              <p className="text-muted-foreground mb-8">
                I'm always excited to discuss new opportunities, creative ideas, 
                or potential collaborations. Feel free to reach out through any of these channels.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, idx) => (
                  <a
                    key={idx}
                    href={info.href}
                    className="flex items-center gap-4 p-4 bg-background/50 backdrop-blur-sm border border-border rounded-lg hover:border-current transition-all duration-300 group"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className={`p-3 bg-${info.color}/10 border border-${info.color} rounded-lg group-hover:bg-${info.color}/20 transition-all duration-300`}>
                      <info.icon className={`h-5 w-5 text-${info.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground mb-1">{info.label}</p>
                      <p className="font-mono text-sm">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Fun fact section */}
              <div className="mt-8 p-6 bg-gradient-to-br from-secondary/10 to-primary/10 border border-secondary/20 rounded-lg">
                <MessageSquare className="h-8 w-8 text-secondary mb-3" />
                <h4 className="font-semibold mb-2">Quick Response Guarantee</h4>
                <p className="text-sm text-muted-foreground">
                  I typically respond to all inquiries within 24 hours. Your message is important to me!
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 animate-fade-in-up">
            <div className="p-8 bg-card border border-border rounded-2xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="John Doe" 
                              className="bg-background border-border focus:border-secondary transition-colors"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Email *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="john@example.com" 
                              className="bg-background border-border focus:border-secondary transition-colors"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="What's this about?" 
                            className="bg-background border-border focus:border-secondary transition-colors"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Message *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell me about your project or idea..." 
                            rows={6}
                            className="bg-background border-border focus:border-secondary resize-none transition-colors"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                        <p className="text-xs text-muted-foreground mt-2">
                          {field.value.length}/1000 characters
                        </p>
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit"
                    disabled={form.formState.isSubmitting}
                    className="w-full bg-gradient-accent text-accent-foreground hover:shadow-glow-cyan transition-all duration-300 hover:scale-105 text-lg py-6"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By submitting this form, you agree to be contacted regarding your inquiry.
                  </p>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
