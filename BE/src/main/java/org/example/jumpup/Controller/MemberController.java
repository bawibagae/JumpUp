package org.example.jumpup.Controller;

import org.example.jumpup.Dto.LoginResponse;
import lombok.RequiredArgsConstructor;
import org.example.jumpup.Entity.Member;
import org.example.jumpup.Service.MemberService;
import org.example.jumpup.unti.JwtUtil;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/member")
@RequiredArgsConstructor
public class MemberController {

    private final MemberService memberService;
    private final JwtUtil jwtUtil;


    @PostMapping("/register")
    public Member signup(@RequestBody Member member) {

        return memberService.signup(member);
    }

    @PostMapping("/login")
    public LoginResponse signin(@RequestBody Member member){

        Member loginMember = memberService.signin(member);

        String token = jwtUtil.createToken(
                loginMember.getUsername()
        );

        return new LoginResponse(
                token,
                loginMember.getUsername()
        );
    }
}
