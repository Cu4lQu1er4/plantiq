// // lib/screens/auth/login_screen.dart

// import 'package:flutter/material.dart';
// import 'register_screen.dart';
// import 'package:plantiq/main.dart';

// class LoginScreen extends StatefulWidget {
//   const LoginScreen({super.key});

//   @override
//   State<LoginScreen> createState() => _LoginScreenState();
// }

// class _LoginScreenState extends State<LoginScreen> {
//   final _formKey = GlobalKey<FormState>();
//   final TextEditingController _emailController = TextEditingController();
//   final TextEditingController _passwordController = TextEditingController();

//   void _submitForm() {
//     if (_formKey.currentState!.validate()){
//       print('Email: ${_emailController.text}');
//       print('Password: ${_passwordController.text}');
//     }
//   }

//   @override
//   Widget build(BuildContext context) {
//     return Scaffold(
//       backgroundColor: Color(0xFF1C1F2A),
//       body: SafeArea(
//         child: Center(
//           child: Padding(
//             padding: const EdgeInsets.all(24.0),
//             child: Container(
//               decoration: BoxDecoration(
//                 color: Color(0xFF2B2F3A),
//                 borderRadius: BorderRadius.circular(20),
//               ),
//               width: 600,
//               height: 600,
//               padding: const EdgeInsets.all(40),
//               child: Column(
//                 mainAxisAlignment: MainAxisAlignment.center,
//                 children: [
//                   GestureDetector(
//                     onTap: () {
//                       Navigator.push(
//                         context, 
//                         MaterialPageRoute(builder: (context) => const PaginaInicio()),
//                       );
//                     },
//                     child: Image.asset(
//                       'assets/images/Logo.png',
//                       width: 400,
//                     ),
//                   ),
                  
//                   const SizedBox(height: 25),

//                   const Text(
//                     'Inicio de sesión',
//                     style: TextStyle(
//                       fontSize: 20,
//                       color: Color(0xFFE3E3E3),
//                       fontWeight: FontWeight.bold,
//                     ),
//                   ),

//                   const SizedBox(height: 25),

//                   Form(
//                     key: _formKey,
//                     child: Column(
//                       crossAxisAlignment: CrossAxisAlignment.start,
//                       children: [
//                         //email
//                         TextFormField(
//                           controller: _emailController,
//                           style: const TextStyle(color: Color(0xFFE3E3E3)),
//                           decoration: InputDecoration(
//                             labelText: 'Correo electronico',
//                             labelStyle: const TextStyle(color: Color(0xFFE3E3E3)),
//                             filled: true,
//                             fillColor: Color(0xFF1C1F2A),
//                             prefixIcon: Icon(Icons.email, color: Color(0xFFE3E3E3),),
//                             enabledBorder: OutlineInputBorder(
//                               borderRadius: BorderRadius.circular(5),
//                               borderSide: BorderSide.none,
//                             ),
//                             focusedBorder: OutlineInputBorder(
//                               borderSide:  BorderSide.none,
//                               borderRadius: BorderRadius.circular(5)
//                             ),
//                           ),
//                           validator: (value) {
//                             if (value == null || value.isEmpty) {
//                               return 'Por favor ingresa tu correo';
//                             }
//                             if (!value.contains('@')) {
//                               return 'Correo inválido';
//                             }
//                             return null;
//                           },
//                         ),
//                         const SizedBox(height: 30),
//                         //password
//                         TextFormField(
//                           controller: _passwordController,
//                           obscureText: true,
//                           style: const TextStyle(color: Color(0xFFE3E3E3)),
//                           decoration: InputDecoration(
//                             labelText: 'Contraseña',
//                             labelStyle: const TextStyle(color: Color(0xFFE3E3E3)),
//                             filled: true,
//                             fillColor: Color(0xFF1C1F2A),
//                             prefixIcon: Icon(Icons.password, color:Color(0xFFE3E3E3)),
//                             enabledBorder: OutlineInputBorder(
//                               borderSide: BorderSide.none,
//                               borderRadius: BorderRadius.circular(5),
//                             ),
//                             focusedBorder: OutlineInputBorder(
//                               borderRadius: BorderRadius.circular(5),
//                               borderSide: BorderSide.none,
//                             ),
//                           ),
//                           validator: (value) {
//                             if (value == null || value.isEmpty ) {
//                               return 'Por favor ingresa tu contraseña';
//                             }
//                             if (value.length < 6) {
//                               return 'Minimo 6 caracteres';
//                             }
//                             return null;
//                           },
//                         ),
//                         const SizedBox(height: 40),
//                         //boton 
//                         Center(
//                           child: GestureDetector(
//                             onTap: _submitForm,
//                             child: Container(
//                               padding: const EdgeInsets.symmetric(horizontal: 35, vertical: 8),
//                               decoration: BoxDecoration(
//                                 gradient: const LinearGradient(
//                                   colors: [Color(0xFFDA00FF), Color(0xFF7E0FF5),Color(0xFFDA00FF)],
//                                   begin: Alignment.topLeft,
//                                   end: Alignment.bottomRight,
//                                 ),
//                                 borderRadius: BorderRadius.circular(10),
//                               ),
//                               child: const Text(
//                                 'Iniciar sesión',
//                                 style: TextStyle(
//                                   color: Color(0xFFE3E3E3),
//                                   fontSize: 18,
//                                   fontWeight: FontWeight.bold,
//                                 ),
//                               ),
//                             ),
//                           ),
//                         ),
//                         //enlace
//                         Center(
//                           child: RichText(
//                             text: TextSpan(
//                               style: const TextStyle(
//                                 color: Color(0xFFE3E3E3),
//                                 fontSize: 16,
//                               ),
//                               children: [
//                                 const TextSpan(
//                                   text: 'Si no te has inscrito registrate '
//                                 ),
//                                 WidgetSpan(
//                                   child: GestureDetector(
//                                     onTap: () {
//                                       Navigator.push(
//                                         context,
//                                         MaterialPageRoute(
//                                           builder: (context) => const RegisterScreen(),
//                                         ),
//                                       );
//                                     },
//                                     child: ShaderMask(
//                                       shaderCallback:(bounds)=> const LinearGradient(
//                                         colors: [
//                                           Color(0xFFDA00FF), 
//                                           Color(0xFF7E0FF5),
//                                           Color(0xFFDA00FF),
//                                         ],
//                                         begin: Alignment.topLeft,
//                                         end: Alignment.bottomRight,
//                                       ).createShader(bounds),
//                                       child: Text(
//                                         'aquí.',
//                                         style: const TextStyle(
//                                           fontSize: 16,
//                                           fontWeight: FontWeight.bold,
//                                           color: Colors.white,
//                                         ),
//                                       ),
//                                     )
//                                   )
//                                 )
//                               ]
//                             ),
//                           ),
//                         )
//                       ],
//                     ),
//                   )
//                 ],
//               ),
//             ),
//           ),
//         ),
//       ),
//     );
//   }
// }

import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

import 'register_screen.dart';
import 'package:plantiq/main.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();

  bool _isLoading = false;
  String? _errorMessage;

  Future<void> _submitForm() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    final url = Uri.parse('http://127.0.0.1:8000/login/');
    final response = await http.post(
      url,
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        "username": _emailController.text.trim(),
        "password": _passwordController.text.trim(),
      }),
    );

    setState(() {
      _isLoading = false;
    });

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      print('ACCESS TOKEN: ${data['access']}');
      print('REFRESH TOKEN: ${data['refresh']}');

      // Aquí puedes navegar a la siguiente pantalla
      // Navigator.pushReplacement(...);

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Inicio de sesión exitoso')),
      );
    } else {
      final data = jsonDecode(response.body);
      setState(() {
        _errorMessage = data['error'] ?? 'Error al iniciar sesión';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF1C1F2A),
      body: SafeArea(
        child: Center(
          child: Padding(
            padding: const EdgeInsets.all(24.0),
            child: Container(
              decoration: BoxDecoration(
                color: const Color(0xFF2B2F3A),
                borderRadius: BorderRadius.circular(20),
              ),
              width: 600,
              height: 650,
              padding: const EdgeInsets.all(40),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  GestureDetector(
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(builder: (context) => const PaginaInicio()),
                      );
                    },
                    child: Image.asset(
                      'assets/images/Logo.png',
                      width: 400,
                    ),
                  ),
                  const SizedBox(height: 25),
                  const Text(
                    'Inicio de sesión',
                    style: TextStyle(
                      fontSize: 20,
                      color: Color(0xFFE3E3E3),
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 25),
                  Form(
                    key: _formKey,
                    child: Column(
                      children: [
                        TextFormField(
                          controller: _emailController,
                          style: const TextStyle(color: Color(0xFFE3E3E3)),
                          decoration: _inputDecoration("Correo electrónico", Icons.email),
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Por favor ingresa tu correo';
                            }
                            if (!value.contains('@')) {
                              return 'Correo inválido';
                            }
                            return null;
                          },
                        ),
                        const SizedBox(height: 20),
                        TextFormField(
                          controller: _passwordController,
                          obscureText: true,
                          style: const TextStyle(color: Color(0xFFE3E3E3)),
                          decoration: _inputDecoration("Contraseña", Icons.password),
                          validator: (value) {
                            if (value == null || value.isEmpty) {
                              return 'Por favor ingresa tu contraseña';
                            }
                            if (value.length < 6) {
                              return 'Mínimo 6 caracteres';
                            }
                            return null;
                          },
                        ),
                        const SizedBox(height: 20),

                        if (_errorMessage != null)
                          Text(
                            _errorMessage!,
                            style: const TextStyle(color: Colors.red),
                          ),

                        const SizedBox(height: 20),

                        GestureDetector(
                          onTap: _isLoading ? null : _submitForm,
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 35, vertical: 8),
                            decoration: BoxDecoration(
                              gradient: const LinearGradient(
                                colors: [Color(0xFFDA00FF), Color(0xFF7E0FF5), Color(0xFFDA00FF)],
                                begin: Alignment.topLeft,
                                end: Alignment.bottomRight,
                              ),
                              borderRadius: BorderRadius.circular(10),
                            ),
                            child: _isLoading
                                ? const CircularProgressIndicator(color: Colors.white)
                                : const Text(
                                    'Iniciar sesión',
                                    style: TextStyle(
                                      color: Color(0xFFE3E3E3),
                                      fontSize: 18,
                                      fontWeight: FontWeight.bold,
                                    ),
                                  ),
                          ),
                        ),
                        const SizedBox(height: 10),
                        Center(
                          child: RichText(
                            text: TextSpan(
                              style: const TextStyle(color: Color(0xFFE3E3E3), fontSize: 16),
                              children: [
                                const TextSpan(text: 'Si no te has inscrito regístrate '),
                                WidgetSpan(
                                  child: GestureDetector(
                                    onTap: () {
                                      Navigator.push(
                                        context,
                                        MaterialPageRoute(builder: (context) => const RegisterScreen()),
                                      );
                                    },
                                    child: ShaderMask(
                                      shaderCallback: (bounds) => const LinearGradient(
                                        colors: [Color(0xFFDA00FF), Color(0xFF7E0FF5), Color(0xFFDA00FF)],
                                        begin: Alignment.topLeft,
                                        end: Alignment.bottomRight,
                                      ).createShader(bounds),
                                      child: const Text(
                                        'aquí.',
                                        style: TextStyle(
                                          fontSize: 16,
                                          fontWeight: FontWeight.bold,
                                          color: Colors.white,
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        )
                      ],
                    ),
                  )
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  InputDecoration _inputDecoration(String label, IconData icon) {
    return InputDecoration(
      labelText: label,
      labelStyle: const TextStyle(color: Color(0xFFE3E3E3)),
      filled: true,
      fillColor: const Color(0xFF1C1F2A),
      prefixIcon: Icon(icon, color: const Color(0xFFE3E3E3)),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(5),
        borderSide: BorderSide.none,
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(5),
        borderSide: BorderSide.none,
      ),
    );
  }
}
